import app from '@adonisjs/core/services/app'
import { type HttpContext, ExceptionHandler } from '@adonisjs/core/http'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction

  /**
   * The method is used for handling errors and returning
   * response to the client
   */
  async handle(error: unknown, ctx: HttpContext) {
    if (
      ctx.request.url().startsWith('/admin') &&
      typeof error === 'object' &&
      error !== null &&
      'status' in error &&
      typeof error.status === 'number' &&
      error.status >= 400 &&
      error.status < 500
    ) {
      const message =
        'message' in error && typeof error.message === 'string'
          ? error.message
          : 'La demande est invalide.'
      const messages =
        'messages' in error && Array.isArray(error.messages)
          ? error.messages
              .filter(
                (item): item is { message: string } =>
                  typeof item === 'object' &&
                  item !== null &&
                  'message' in item &&
                  typeof item.message === 'string'
              )
              .map((item) => item.message)
          : []
      return ctx.response
        .status(error.status)
        .send(await ctx.view.render('error', { title: 'Erreur', message, messages }))
    }
    return super.handle(error, ctx)
  }

  /**
   * The method is used to report error to the logging service or
   * the a third party error monitoring service.
   *
   * @note You should not attempt to send a response from this method.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}
