import { createSlice } from "@reduxjs/toolkit";

export const searchSlice = createSlice({
    name: "search",
    initialState: {
        query: '',
        activeTab: 'photos',
        results: [],
        loading: false,
        error: null,
        isSearched: false,

    },
    reducers: {
        setQuery(state, actions) { state.query = actions.payload },
        setActiveTab(state, actions) { state.activeTab = actions.payload },
        setResults(state, actions) {
            state.results = actions.payload
            state.loading = false
        },
        setLoading(state, actions) {
            state.loading = true
            state.error = null
        },
        setError(state, actions) {
            state.error = actions.payload
            state.loading = false
        },
        clearResults(state) {
            state.results = []
        },
        setSearched(state, actions) {
            state.isSearched = actions.payload
        }
    }
})

export const { setQuery, setActiveTab, setResults, setLoading, setError, clearResults, setSearched } = searchSlice.actions;
export default searchSlice.reducer