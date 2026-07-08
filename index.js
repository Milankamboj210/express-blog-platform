import express from "express";
const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
const essays = [];
app.get("/", (req, res) => {
    const search = req.query.search;
    let filteredEssays = essays;
    if (search) {
        filteredEssays = essays.filter((essay) =>
            essay.title.toLowerCase().includes(search.toLowerCase())
        );
    }
    res.render("index", {
        essays: filteredEssays,
        search,
    });
});
app.get("/essay/:id", (req, res) => {
    const id = req.params.id;
    const essay = essays.find((essay) => essay.id == id);
    if (!essay) {
        return res.status(404).send("Essay not found");
    }
    res.render("essay", {
        essay,
    });
});
app.get("/create", (req, res) => {
    console.log("GET /create hit");
    res.render("create");
});
app.get("/edit/:id", (req, res) => {
    const id = req.params.id;
    const essay = essays.find((essay) => essay.id == id);
    console.log(essay);
    res.render("edit",{
     essay,
    });
});
app.post("/post", (req, res) => {
    const title = req.body["title"];
    const content = req.body["content"];
    const notes = req.body["notes"];
    const credits = req.body["credits"];
    const essay = {
        id:essays.length,
        title: title,
        date:new Date(),
        content: content,
        notes:notes,
        credits:credits,
    };
    essays.push(essay);
    res.redirect("/");
});
app.post("/edit/:id", (req, res) => {
    const id = req.params.id;
    const essay = essays.find((essay) => essay.id == id);
    essay.title = req.body.title;
    essay.content = req.body.content;
    essay.notes = req.body.notes;
    essay.credits = req.body.credits;
    res.redirect(`/essay/${id}`);
});
app.post("/delete/:id", (req, res) => {
    const id = req.params.id;
    const index = essays.findIndex((essay) => essay.id == id);
    essays.splice(index, 1);
    res.redirect("/");
});
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});