export function addToRecent(list, item, vendorId, vendorName) {
  const filtered = list.filter((i) => i.id !== item.id)
  const newItem = {
    id: item.id,
    name: item.name,
    price: item.price,
    photoUrl: item.photoUrl ?? null, 
    vendorId,
    vendorName,
  }
  return [newItem, ...filtered].slice(0, 5)
}