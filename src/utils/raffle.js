export function canonicalizeNumber(value) {
  if (!/^[0-9]+$/.test(value)) return null
  const canonical = value.replace(/^0+/, '')
  return canonical && canonical !== '0' ? canonical : null
}

export function formatMoney(amount) {
  return `$${new Intl.NumberFormat('es-CL').format(amount)}`
}
