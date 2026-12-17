import { Extension } from "@codemirror/state";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import {css } from "@codemirror/lang-css";
import { python } from "@codemirror/lang-python";
import { json } from "@codemirror/lang-json";
import { markdown } from "@codemirror/lang-markdown";

export const getLanguageExtension = (filename: string): Extension => {
    const ext = filename.split(".").pop()?.toLowerCase();

    switch (ext) {
        case "js":
            return javascript();
        case "html":
            return html();
        case "css":
            return css();
        case "py":
            return python();
        case "json":
            return json();
        case "md":
            return markdown();
        default:
            return javascript(); // Default to JavaScript if no matching extension is found
    }
}