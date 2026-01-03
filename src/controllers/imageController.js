

const userModel = require("../models/userModel");
const FormData = require("form-data");
const axios = require("axios");

const generateImage = async (req, res) => {
    try {
        const { userId, prompt } = req.body;

        const user = await userModel.findById(userId);
        if (!user || !prompt) {
            return res.json({ success: false, message: "Missing Details" });
        }
        if (user.creditBalance <= 0) {
            return res.json({ success: false, message: "No CreditBalance", creditBalance: user.creditBalance });
        }

        const formData = new FormData();
        formData.append("prompt", prompt);

        const { data } = await axios.post(
            "https://clipdrop-api.co/text-to-image/v1",
            formData,
            {
                headers: {
                    'x-api-key': process.env.CLIP_DROP_API,
                },
                responseType: "arraybuffer",
            }
        );

        const base64image = Buffer.from(data, "binary").toString("base64");
        const resultImage = `data:image/png;base64,${base64image}`;

        await userModel.findByIdAndUpdate(user._id, { creditBalance: user.creditBalance - 1 });

        res.json({
            success: true,
            message: "Image Generated",
            creditBalance: user.creditBalance - 1,
            resultImage,
        });
    } catch (err) {
        console.log(err);
        res.json({ success: false, message: err.message });
    }
};

module.exports = generateImage;
