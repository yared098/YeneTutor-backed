function normalizeText(text) {
    return text
        // math fixes
        .replace(/x2/g, "x²")
        .replace(/x\^2/g, "x²")
        .replace(/(\d+)x/g, "$1x")
        
        // spacing fixes
        .replace(/\s+/g, " ")
        .trim();
}

module.exports = { normalizeText };