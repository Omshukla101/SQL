const parseInteger = (value) => {
    if (typeof value === 'number') {
        return Number.isInteger(value) ? value : null;
    }
    if (typeof value === 'string' && value.trim() !== '') {
        const parsed = Number(value.trim());
        return Number.isInteger(parsed) ? parsed : null;
    }
    return null;
};

module.exports = parseInteger;
