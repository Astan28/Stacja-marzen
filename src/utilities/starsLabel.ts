export const starsLabel = (count: number) =>
  `${count} ${count === 1 ? 'gwiazdka' : count < 5 ? 'gwiazdki' : 'gwiazdek'}`
