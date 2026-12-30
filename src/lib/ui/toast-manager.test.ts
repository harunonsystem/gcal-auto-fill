import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { ToastManager, toastManager } from './toast-manager'
import { showConfirmToast } from '../toast'
import { CSS_CLASSES } from '../constants'

class FakeClassList {
  private classes = new Set<string>()

  add(...tokens: string[]): void {
    for (const token of tokens) {
      if (token) this.classes.add(token)
    }
  }

  remove(...tokens: string[]): void {
    for (const token of tokens) {
      this.classes.delete(token)
    }
  }

  contains(token: string): boolean {
    return this.classes.has(token)
  }

  setFromString(value: string): void {
    this.classes = new Set(value.split(/\s+/).filter(Boolean))
  }

  toString(): string {
    return Array.from(this.classes).join(' ')
  }
}

class FakeElement {
  id = ''
  type = ''
  textContent = ''
  parentNode: FakeElement | null = null
  children: FakeElement[] = []
  style: Record<string, string> = { cssText: '' }
  onclick: (() => void) | null = null
  classList = new FakeClassList()

  constructor(public tagName: string) {}

  get className(): string {
    return this.classList.toString()
  }

  set className(value: string) {
    this.classList.setFromString(value)
  }

  appendChild(child: FakeElement): FakeElement {
    child.parentNode = this
    this.children.push(child)
    return child
  }

  removeChild(child: FakeElement): FakeElement {
    const idx = this.children.indexOf(child)
    if (idx !== -1) {
      this.children.splice(idx, 1)
      child.parentNode = null
    }
    return child
  }

  click(): void {
    this.onclick?.()
  }

  findAll(predicate: (el: FakeElement) => boolean): FakeElement[] {
    const results: FakeElement[] = []
    for (const child of this.children) {
      if (predicate(child)) results.push(child)
      results.push(...child.findAll(predicate))
    }
    return results
  }
}

function setupFakeDom(language: string): FakeElement {
  const body = new FakeElement('body')

  vi.stubGlobal('document', {
    body,
    createElement: (tag: string) => new FakeElement(tag.toLowerCase()),
  })
  vi.stubGlobal('navigator', { language })
  vi.stubGlobal('requestAnimationFrame', (cb: () => void) => {
    cb()
    return 1
  })

  return body
}

describe('ToastManager and showConfirmToast', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    toastManager.destroy()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('renders both Cancel and Confirm buttons even when onCancel is omitted', () => {
    const body = setupFakeDom('en-US')
    const onConfirm = vi.fn()

    showConfirmToast('Apply changes?', onConfirm)

    const buttons = body.findAll((el) => el.tagName === 'button')
    expect(buttons.map((b) => b.textContent)).toEqual(['Cancel', 'Confirm'])
    expect(buttons.every((b) => b.type === 'button')).toBe(true)
  })

  it('dismisses toast without calling onConfirm when Cancel is clicked', () => {
    const body = setupFakeDom('en-US')
    const onConfirm = vi.fn()
    const onCancel = vi.fn()
    const manager = new ToastManager()

    void manager.show({
      message: 'Confirm event?',
      type: 'info',
      duration: 0,
      onConfirm,
      onCancel,
    })

    const buttons = body.findAll((el) => el.tagName === 'button')
    const cancelButton = buttons.find((b) => b.textContent === 'Cancel')
    expect(cancelButton).toBeDefined()

    cancelButton!.click()
    vi.advanceTimersByTime(300)

    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(onConfirm).not.toHaveBeenCalled()
    expect(body.findAll((el) => el.classList.contains(CSS_CLASSES.TOAST))).toHaveLength(0)

    manager.destroy()
  })

  it('calls onConfirm once and dismisses toast when Confirm is clicked', () => {
    const body = setupFakeDom('en-US')
    const onConfirm = vi.fn()
    const manager = new ToastManager()

    void manager.show({
      message: 'Confirm event?',
      type: 'info',
      duration: 0,
      onConfirm,
    })

    const buttons = body.findAll((el) => el.tagName === 'button')
    const confirmButton = buttons.find((b) => b.textContent === 'Confirm')
    expect(confirmButton).toBeDefined()

    confirmButton!.click()
    confirmButton!.click()
    vi.advanceTimersByTime(300)

    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(body.findAll((el) => el.classList.contains(CSS_CLASSES.TOAST))).toHaveLength(0)

    manager.destroy()
  })

  it('localizes Cancel and Confirm buttons in Japanese', () => {
    const body = setupFakeDom('ja-JP')

    showConfirmToast('適用しますか？', vi.fn())

    const buttons = body.findAll((el) => el.tagName === 'button')
    expect(buttons.map((b) => b.textContent)).toEqual(['キャンセル', '適用'])
  })

  it('uses stylesheet CSS classes for dark-mode compatibility instead of hardcoded white background', () => {
    const body = setupFakeDom('en-US')

    showConfirmToast('Apply changes?', vi.fn())

    const toasts = body.findAll((el) => el.classList.contains(CSS_CLASSES.TOAST))
    expect(toasts).toHaveLength(1)
    expect(toasts[0]!.style.cssText).not.toContain('#ffffff')

    const confirmButton = body
      .findAll((el) => el.tagName === 'button')
      .find((b) => b.textContent === 'Confirm')
    expect(confirmButton?.classList.contains(`${CSS_CLASSES.TOAST_BUTTON}--primary`)).toBe(true)
  })

  it('waits for user action before advancing the toast queue', async () => {
    const body = setupFakeDom('en-US')
    const manager = new ToastManager()
    let firstResolved = false

    const firstPromise = manager
      .show({
        message: 'First confirm',
        type: 'info',
        duration: 0,
        onConfirm: vi.fn(),
      })
      .then(() => {
        firstResolved = true
      })

    void manager.show({
      message: 'Second confirm',
      type: 'info',
      duration: 0,
      onConfirm: vi.fn(),
    })

    await Promise.resolve()
    expect(firstResolved).toBe(false)
    expect(body.findAll((el) => el.classList.contains(CSS_CLASSES.TOAST))).toHaveLength(1)

    const cancelButton = body
      .findAll((el) => el.tagName === 'button')
      .find((b) => b.textContent === 'Cancel')
    cancelButton!.click()
    await firstPromise

    expect(firstResolved).toBe(true)
    vi.advanceTimersByTime(600)

    const messages = body
      .findAll((el) => el.classList.contains(CSS_CLASSES.TOAST_MESSAGE))
      .map((el) => el.textContent)
    expect(messages).toContain('Second confirm')

    manager.destroy()
  })
})
