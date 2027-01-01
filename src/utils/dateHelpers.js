export function getWarrantyStatus(purchaseDate, warrantyMonths) {
  const end = new Date(purchaseDate);
  end.setMonth(end.getMonth() + warrantyMonths);
  const daysLeft = Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24));
  let status = "active";
  if (daysLeft < 0) status = "expired";
  else if (daysLeft <= 30) status = "expiring";
  return { daysLeft, status };
}

export function getReturnStatus(purchaseDate, returnDays) {
  const end = new Date(purchaseDate);
  end.setDate(end.getDate() + returnDays);
  const daysLeft = Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24));
  return { daysLeft, expired: daysLeft < 0 };
}