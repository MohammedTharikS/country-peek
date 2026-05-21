function useCountries() {
  return {
    countries: [],
    loading: false,
    error: null,
  }
}

export default useCountries
export { useCountries }