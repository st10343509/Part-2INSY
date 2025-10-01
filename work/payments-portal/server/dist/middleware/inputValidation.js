"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateBody = validateBody;
function validateBody(schema) {
    return (req, res, next) => {
        if (typeof req.body !== "object" || req.body === null) {
            return res.status(400).json({ error: "Invalid JSON" });
        }
        // Reject unknown fields (strict whitelist)
        const allowed = new Set(Object.keys(schema));
        for (const key of Object.keys(req.body)) {
            if (!allowed.has(key)) {
                return res.status(400).json({ error: `Unexpected field: ${key}` });
            }
        }
        for (const [name, spec] of Object.entries(schema)) {
            const raw = req.body[name];
            if (raw === undefined || raw === null || raw === "") {
                if (spec.required)
                    return res.status(400).json({ error: `Missing ${name}` });
                continue;
            }
            if (typeof raw !== "string")
                return res.status(400).json({ error: `${name} must be a string` });
            if (spec.min && raw.length < spec.min)
                return res.status(400).json({ error: `${name} too short` });
            if (spec.max && raw.length > spec.max)
                return res.status(400).json({ error: `${name} too long` });
            if (!spec.pattern.test(raw))
                return res.status(400).json({ error: `${name} has invalid characters` });
            if (spec.custom && !spec.custom(raw))
                return res.status(400).json({ error: `${name} is invalid` });
        }
        next();
    };
}
