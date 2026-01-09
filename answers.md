1. In one sentence: What does res.render(view, data) do?
It compiles the specified EJS template file (view) using the provided data object and sends the resulting HTML string to the client.

2. What is the difference between <%= %> and <%- %>?
<%= %> escapes the output (interprets it as plain text to prevent XSS), while <%- %> renders unescaped raw HTML.

3. Where does Express look for EJS templates (folder path)?
By default, Express looks in the ./views folder, but this can be configured using app.set("views", path).