export function extractQueryParameters(query) {
    return query.substr(1).split('&').reduce((queryParams , param) => {
        const [key , value] = param.split('=')
        decodeURIComponent(value)
        queryParams[key] = value

        return queryParams
    } , {})
}