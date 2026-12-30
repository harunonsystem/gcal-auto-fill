import type { ToastOptions } from '../types'
import { CONFIG, CSS_CLASSES } from '../constants'
import { ErrorHandler } from '../error-handler'
import { t } from '../i18n'

const REMOVE_ANIMATION_MS = 300
const QUEUE_DELAY_MS = 300

export class ToastManager {
  private queue: Array<{ options: ToastOptions; resolve: () => void }> = []
  private activeToast: HTMLElement | null = null
  private container: HTMLElement | null = null

  private ensureContainer(): void {
    if (this.container) return

    this.container = document.createElement('div')
    this.container.id = CSS_CLASSES.TOAST_CONTAINER
    this.container.className = CSS_CLASSES.TOAST_CONTAINER
    document.body.appendChild(this.container)
  }

  show(options: ToastOptions): Promise<void> {
    return new Promise((resolve) => {
      if (this.queue.length >= CONFIG.ui.maxToastsInQueue) {
        resolve()
        return
      }

      this.queue.push({ options, resolve })
      void this.processQueue()
    })
  }

  private async processQueue(): Promise<void> {
    if (this.activeToast || this.queue.length === 0) return

    const { options, resolve } = this.queue.shift()!
    let finishAction: (() => void) | null = null
    const actionPromise =
      options.onConfirm || options.onCancel
        ? new Promise<void>((res) => {
            finishAction = res
          })
        : null

    this.activeToast = this.createToast(options, () => finishAction?.())

    try {
      await this.displayToast(this.activeToast, options, actionPromise)
    } catch (error) {
      ErrorHandler.handleUnknown(error)
    }

    this.activeToast = null
    resolve()

    setTimeout(() => void this.processQueue(), QUEUE_DELAY_MS)
  }

  private createToast(options: ToastOptions, onDismiss: () => void): HTMLElement {
    const toast = document.createElement('div')
    toast.className = `${CSS_CLASSES.TOAST} ${CSS_CLASSES.TOAST}-${options.type}`

    const message = document.createElement('div')
    message.className = CSS_CLASSES.TOAST_MESSAGE
    message.textContent = options.message
    toast.appendChild(message)

    if (options.onConfirm || options.onCancel) {
      const actions = document.createElement('div')
      actions.className = CSS_CLASSES.TOAST_ACTIONS
      let handled = false

      const dismiss = (callback?: () => void) => {
        if (handled) return
        handled = true
        callback?.()
        this.removeToast(toast)
        onDismiss()
      }

      const cancelBtn = document.createElement('button')
      cancelBtn.type = 'button'
      cancelBtn.className = CSS_CLASSES.TOAST_BUTTON
      cancelBtn.textContent = t('cancelButton')
      cancelBtn.onclick = () => dismiss(options.onCancel)
      actions.appendChild(cancelBtn)

      if (options.onConfirm) {
        const confirmBtn = document.createElement('button')
        confirmBtn.type = 'button'
        confirmBtn.className = `${CSS_CLASSES.TOAST_BUTTON} ${CSS_CLASSES.TOAST_BUTTON_PRIMARY}`
        confirmBtn.textContent = t('confirmButton')
        confirmBtn.onclick = () => dismiss(options.onConfirm)
        actions.appendChild(confirmBtn)
      }

      toast.appendChild(actions)
    }

    return toast
  }

  private async displayToast(
    toast: HTMLElement,
    options: ToastOptions,
    actionPromise: Promise<void> | null,
  ): Promise<void> {
    this.ensureContainer()
    this.container!.appendChild(toast)

    requestAnimationFrame(() => {
      toast.classList.add(CSS_CLASSES.TOAST_VISIBLE)
    })

    if (actionPromise) {
      await actionPromise
      return
    }

    await new Promise((resolve) => setTimeout(resolve, options.duration || CONFIG.ui.toastDuration))
    this.removeToast(toast)
  }

  private removeToast(toast: HTMLElement): void {
    toast.classList.remove(CSS_CLASSES.TOAST_VISIBLE)

    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast)
      }
    }, REMOVE_ANIMATION_MS)
  }

  destroy(): void {
    if (this.container?.parentNode) {
      this.container.parentNode.removeChild(this.container)
    }
    this.container = null
    this.queue = []
    this.activeToast = null
  }
}

export const toastManager = new ToastManager()
