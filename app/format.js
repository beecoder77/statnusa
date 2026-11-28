// Number formatting for the Indonesian locale (id-ID uses a comma
// decimal and a dot thousands separator). Kept in its own file so every
// view formats figures the same way.

export function fmtNum(n, decimals = 2) {
  return n.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtInt(n) {
  return Math.round(n).toLocaleString('id-ID');
}

export function fmtThousands(n) {
  return n.toLocaleString('id-ID');
}
