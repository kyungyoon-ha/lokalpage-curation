export const mapRegion: Record<Region, { label: string; color: string }> = {
  CEBU: { label: '세부', color: 'magenta' },
  BOHOL: { label: '보홀', color: 'green' },
  BALI: { label: '발리', color: 'orange' },
}

const formatRegion = (region: Region) => {
  try {
    return mapRegion[region]
  } catch {
    return { label: '', color: 'gray' }
  }
}

export default formatRegion
