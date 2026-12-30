
function normalize(value) {
  return String(value ?? '').trim().toLowerCase()
}

export function filterAdminUsers(
  users = [],
  { search = '', role = 'all', status = 'all' } = {}
) {
  const query = normalize(search)
  const selectedRole = normalize(role)
  const selectedStatus = normalize(status)

  return users.filter((user) => {
    const matchesSearch = !query || [
      user.name,
      user.email,
      user.phone,
      user.organization_name,
      user.contact_person,
      user.village,
      user.mandal,
      user.district
    ].some((value) => normalize(value).includes(query))

    const matchesRole =
      selectedRole === 'all' ||
      normalize(user.role) === selectedRole

    const matchesStatus =
      selectedStatus === 'all' ||
      normalize(user.status) === selectedStatus

    return matchesSearch && matchesRole && matchesStatus
  })
}

export function filterAdminCrops(
  crops = [],
  { search = '', district = '', status = 'all' } = {}
) {
  const query = normalize(search)
  const districtQuery = normalize(district)
  const selectedStatus = normalize(status)

  return crops.filter((crop) => {
    const matchesSearch = !query || [
      crop.crop_name,
      crop.variety,
      crop.farmer_name,
      crop.quality_grade
    ].some((value) => normalize(value).includes(query))

    return matchesSearch
      && (!districtQuery || normalize(crop.district).includes(districtQuery))
      && (selectedStatus === 'all' || normalize(crop.status) === selectedStatus)
  })
}

export function adminTrendSeries(trends = [], role) {
  const filtered = role
    ? trends.filter((item) => normalize(item.role) === normalize(role))
    : trends

  return [...filtered]
    .sort((left, right) =>
      String(left.date).localeCompare(String(right.date))
    )
    .slice(-14)
}

export function adminDashboardStats(dashboard = {}) {
  dashboard = dashboard || {}

  return {
    farmers: Number(dashboard.farmers || 0),
    buyers: Number(dashboard.buyers || 0),
    crops: Number(dashboard.crops || 0),
    active_crops: Number(dashboard.active_crops || 0),
    pending_farmer_verifications: Number(dashboard.pending_farmer_verifications || 0),
    pending_buyer_verifications: Number(dashboard.pending_buyer_verifications || 0),
    enquiries: Number(dashboard.enquiries || 0)
  }
}
