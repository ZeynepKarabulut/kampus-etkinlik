import jwt from "jsonwebtoken";

export function verifyAuth(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        // 1. Authorization başlığı var mı ve "Bearer " ile başlıyor mu?
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ error: { message: "Authentication token missing or malformed" } });
        }

        // 2. "Bearer " kısmını atıp sadece token'ı al
        const token = authHeader.split(" ")[1];

        // 3. Token'ı JWT_SECRET ile doğrula (asla decode kullanmıyoruz, verify imza kontrolü yapar!)
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4. Payload içerisindeki sub (kullanıcı id'si) değerini req.user içine ata
        req.user = { id: decoded.sub };

        // 5. Her şey yolunda, sonraki adıma (controller'a) geç
        next();
    } catch (err) {
        // Token süresi dolmuş, bozuk veya sahte ise verify hata fırlatır, yakalayıp 401 döneriz
        return res.status(401).json({ error: { message: "Invalid or expired token" } });
    }
}