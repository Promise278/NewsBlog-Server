const pool = require('../db')

function seeallBlog(req, res) {
    const sql = `SELECT * FROM posts`;
    pool.query(sql, (err, result) => {
        if (err) {
            console.log("error inserting data: ", err);
            return res.status(500).json({
                success: false,
                message: "Error searching post"
            })
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No blogs found"
            });
        }

        res.status(201).json({
            success: true,
            data: result,
            message: "Post retrieved successfully",
        })
    })
}

function seesinglepost(req, res) {
    const {id} = req.params;
    const sql = `SELECT * FROM posts WHERE id=${id}`;
    pool.query(sql, (err, result) => {
        if (err) {
            console.log("error inserting data: ", err);
            return res.status(500).json({
                success: false,
                message: "Error searching post"
            })
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No blogs found"
            });
        }

        res.status(201).json({
            success: true,
            data: result,
            message: "Post found",
        })
    })
}

function deletepost(req, res) {
    const {id} = req.params;
    const sql = `DELETE posts FROM posts WHERE id=${id}`;
    pool.query(sql, [id], (err, result) => {
        if (err) {
            console.log("error inserting data: ", err);
            return res.status(500).json({
                success: false,
                message: "Error deleting musician"
            })
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Post not found",
            });
        }

        res.status(201).json({
            success: true,
            data: sql,
            message: "Post delete successfully",
        })
    })
}

function addposts(req, res) {
    const { title, slug, content, category_id } = req.body;
    const author_id = req.user.id;

    if (!title || !slug || !content) {
        return res.status(400).json({
            success: false,
            message: "Please provide title, slug, and content",
        });
    }

    const sql = `
        INSERT INTO posts (title, slug, content, category_id, author_id)
        VALUES (?, ?, ?, ?, ?)
    `;

    pool.query(sql, [title, slug, content, category_id || null, author_id], (err, result) => {
        if (err) {
            console.error("Error inserting data:", err);
            return res.status(500).json({
                success: false,
                message: "Error inserting posts",
            });
        }

        res.status(201).json({
            success: true,
            data: { id: result.insertId, title, slug, content, category_id, author_id },
            message: "Post added successfully",
        });
    });
}

function addCategory(req, res) {
    const { title, slug } = req.body;

    if (!title || !slug) {
        return res.status(400).json({
            success: false,
            message: "Please provide name and slug",
        });
    }

    const sql = "INSERT INTO categories (name, slug) VALUES (?, ?)";
    pool.query(sql, [title, slug], (err, result) => {
        if (err) {
            console.error("Error inserting category:", err);
            return res.status(500).json({
                success: false,
                message: "Error adding category",
            });
        }

        res.status(201).json({
            success: true,
            data: { id: result.insertId, title, slug },
            message: "Category added successfully",
        });
    });
}

function commentpost(req, res) {
    const { post_id, comment } = req.body;
    const author_id = req.user.id;

    if (!post_id || !comment) {
        return res.status(400).json({
            success: false,
            message: "Please provide post_id and content",
        });
    }

    const sql = "INSERT INTO comments (post_id, author_id, content) VALUES (?, ?, ?)";

    pool.query(sql, [post_id, author_id, comment], (err, result) => {
        if (err) {
            console.error("Error inserting comment:", err);
            return res.status(500).json({
                success: false,
                message: "Error adding comment",
            });
        }

        res.status(201).json({
            success: true,
            data: { id: result.insertId, post_id, author_id, comment },
            message: "Comment added successfully",
        });
    });
}

module.exports = { seeallBlog, seesinglepost, deletepost, addposts, addCategory, commentpost };