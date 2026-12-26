import { createError, parseError, type ErrorOptions } from 'evlog'
import { checkoutResponse } from './events'

export const checkoutFailures = [
  {
    label: '银行卡被拒',
    icon: 'i-lucide-credit-card',
    error: { ...checkoutResponse, status: 402, code: 'PAYMENT_DECLINED' },
  },
  {
    label: '购物车已过期',
    icon: 'i-lucide-shopping-cart',
    error: {
      status: 409,
      code: 'CART_EXPIRED',
      message: '你的购物车已过期',
      why: '商品预留超时',
      fix: '检查恢复后的购物车',
    },
  },
  {
    label: '已售罄',
    icon: 'i-lucide-package-x',
    error: {
      status: 409,
      code: 'OUT_OF_STOCK',
      message: '手提袋已售罄',
      why: '最后一个手提袋刚刚售出',
      fix: '从购物车中移除该商品',
    },
  },
] as const

const fallback = { code: undefined, call: 'toast.add(…)', action: '关闭', reset: '显示提示' } as const
export const checkoutBranches = [
  { code: 'PAYMENT_DECLINED', call: 'showRetryWithDifferentCard()', action: '使用尾号 1881 的银行卡', reset: '撤销' },
  { code: 'CART_EXPIRED', call: 'rebuildCart()', action: '查看购物车', reset: '返回' },
  fallback,
] as const

export function checkoutPreview(options: ErrorOptions, reworded: boolean) {
  const thrown = createError(reworded ? { ...options, message: '结账失败' } : options)
  const error = parseError({ data: thrown.toJSON() })
  const branch = checkoutBranches.find(item => item.code === error.code) ?? fallback
  return { error, branch }
}
