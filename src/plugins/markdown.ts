import { defineHastPlugin, defineMdastPlugin } from "satteri";

export const wikiLinks = defineMdastPlugin({
    name: "blog-wiki-links",
    options: { position: true },
    before(_root, ctx) {
        const frontmatter = ctx.data.astro?.frontmatter;
        if (frontmatter) frontmatter.internalLinks = [];
    },
    link(node, ctx) {
        const start = node.position?.start.offset;
        if (start === undefined || !ctx.source.startsWith("[[", start)) return;

        const [path, fragment] = node.url.split("#", 2);
        const segments = path.replace(/^Content\//, "").split("/");
        if (segments.at(-1) === segments.at(-2)) segments.pop();
        const permalink = path ? `/posts/${segments.join("/")}/` : "";
        const hash = fragment
            ? `#${fragment.replace(/\s+/g, "-").toLowerCase()}`
            : "";
        const frontmatter = ctx.data.astro?.frontmatter;
        if (permalink && frontmatter) frontmatter.internalLinks.push(permalink);

        ctx.setField(node, "url", permalink + hash);
        ctx.setField(node, "data", {
            hProperties: { className: ["internal", "new"] },
        });
    },
    image(node, ctx) {
        const start = node.position?.start.offset;
        if (start === undefined || !ctx.source.startsWith("![[", start)) return;

        // Obsidian video embeds remain literal when there is no video renderer.
        if (/\.mp4$/i.test(node.url)) {
            ctx.replaceNode(node, {
                type: "text",
                value: ctx.source.slice(start, node.position?.end.offset),
            });
        }
    },
});

export const postMarkup = defineHastPlugin({
    name: "blog-post-markup",
    element: {
        filter: ["a", "h1", "h2", "h3", "h4", "h5"],
        visit(node, ctx) {
            if (node.tagName === "a") {
                const href = node.properties.href;
                if (
                    typeof href === "string" &&
                    /^(?:https?:|\/\/)/.test(href)
                ) {
                    ctx.setProperty(node, "target", "_blank");
                    ctx.setProperty(node, "rel", ["noopener", "noreferrer"]);
                }
            } else {
                ctx.setField(
                    node,
                    "tagName",
                    `h${Number(node.tagName[1]) + 1}`,
                );
            }
        },
    },
});
