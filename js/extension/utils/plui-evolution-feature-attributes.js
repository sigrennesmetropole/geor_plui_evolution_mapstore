export const mapPluiRequestAttributes = (properties, attributeMappings = {}) =>
    Object.keys(attributeMappings || {}).reduce((request, field) => {
        const attribute = attributeMappings[field];
        if (attribute && properties[attribute] !== undefined) {
            request[field] = properties[attribute];
        }
        return request;
    }, {...properties});
