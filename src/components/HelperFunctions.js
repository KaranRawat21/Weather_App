export const toggleProperty = (prevState, key) => {
  return {
    ...prevState,
    [key]: !prevState[key],
  }
}