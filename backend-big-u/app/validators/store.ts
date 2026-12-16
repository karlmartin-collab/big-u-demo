import vine from '@vinejs/vine'

export const storeValidator = vine.compile(
  vine.object({ name: vine.string().trim().minLength(1).maxLength(255) })
)

export const productValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(1).maxLength(255),
    sku: vine.string().trim().minLength(1).maxLength(255),
  })
)

export const stockValidator = vine.compile(
  vine.object({ stock: vine.number().withoutDecimals().min(0).max(1000000000) })
)

export const supplierValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(1).maxLength(255),
    email: vine.string().trim().email().maxLength(254).nullable().optional(),
  })
)

export const offerValidator = vine.compile(
  vine.object({
    supplierId: vine.number().withoutDecimals().positive(),
    productId: vine.number().withoutDecimals().positive(),
    reference: vine.string().trim().minLength(1).maxLength(255),
    priceCents: vine.number().withoutDecimals().min(0).max(10000000),
  })
)

export const orderValidator = vine.compile(
  vine.object({
    supplierId: vine.number().withoutDecimals().positive(),
    lines: vine
      .array(
        vine.object({
          productId: vine.number().withoutDecimals().positive(),
          quantity: vine.number().withoutDecimals().positive().max(1000000),
        })
      )
      .minLength(1)
      .maxLength(100),
  })
)
