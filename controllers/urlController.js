
const Url = require("../models/Url");
const generateShortCode = require("../utils/generateShortCode");

const createShortUrl = async (req, res, next) => {
    try {
        const { originalUrl } = req.body;

        let newUrl;

        // Try generating a unique short code up to 3 times
        for (let attempt = 0; attempt < 3; attempt++) {
            const shortCode = generateShortCode();

            try {
                newUrl = await Url.create({
                    originalUrl,
                    shortCode
                });

                break;

            } catch (error) {
                // Retry only if the short code already exists
                if (
                    error.code === 11000 &&
                    error.keyPattern?.shortCode &&
                    attempt < 2
                ) {
                    continue;
                }

                throw error;
            }
        }

        if (!newUrl) {
            return res.status(500).json({
                success: false,
                message: "Unable to generate a unique short code. Please try again."
            });
        }

        const shortUrl = `${process.env.BASE_URL}/${newUrl.shortCode}`;

        return res.status(201).json({
            success: true,
            message: "Short URL created successfully",
            data: {
                originalUrl: newUrl.originalUrl,
                shortCode: newUrl.shortCode,
                shortUrl,
                clicks: newUrl.clicks,
                createdAt: newUrl.createdAt
            }
        });

    } catch (error) {
        next(error);
    }
};


const redirectToOriginalUrl = async (req, res, next) => {
    try {
        const { shortCode } = req.params;

        const url = await Url.findOneAndUpdate(
            { shortCode },
            { $inc: { clicks: 1 } },
            { new: true }
        );

        if (!url) {
            return res.status(404).json({
                success: false,
                message: "Short URL not found"
            });
        }

        return res.redirect(302, url.originalUrl);

    } catch (error) {
        next(error);
    }
};

// To Retrieve clicks count
const getUrlStats = async (req, res, next) => {
    try {
        const { shortCode } = req.params;

        const url = await Url.findOne({ shortCode });

        if (!url) {
            return res.status(404).json({
                success: false,
                message: "Short URL not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: {
                originalUrl: url.originalUrl,
                shortCode: url.shortCode,
                shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
                clicks: url.clicks,
                createdAt: url.createdAt,
                updatedAt: url.updatedAt
            }
        });

    } catch (error) {
        next(error);
    }
};

const getAllUrls = async (req, res, next) => {
    try {
        const urls = await Url.find()
            .sort({ createdAt: -1 })
            .limit(10);

        return res.status(200).json({
            success: true,
            count: urls.length,
            data: urls
        });

    } catch (error) {
        next(error);
    }
};




module.exports = { createShortUrl, redirectToOriginalUrl, getUrlStats, getAllUrls};