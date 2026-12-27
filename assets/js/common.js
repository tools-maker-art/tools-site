(function () {
  const tools = [
    {
      title: "Base64 + Gzip Decoder",
      href: "base64-gzip-decoder.html",
      category: "Developer Tools",
      tags: ["Base64", "Gzip", "Decode"],
      description: "Decode compressed Base64 payloads, detect JSON, CSV, XML, or text, then copy or download the result."
    },
    {
      title: "Base64 Decoder",
      href: "base64-decoder.html",
      category: "Developer Tools",
      tags: ["Base64", "Decode"],
      description: "Decode plain Base64 strings to readable text completely in your browser."
    },
    {
      title: "Base64 Encoder",
      href: "base64-encoder.html",
      category: "Developer Tools",
      tags: ["Base64", "Encode", "Files"],
      description: "Encode typed text or a local file into Base64 without uploading anything."
    },
    {
      title: "Gzip + Base64 Encoder",
      href: "gzip-base64-encoder.html",
      category: "Developer Tools",
      tags: ["Gzip", "Base64", "Encode"],
      description: "Compress text with gzip and encode it as Base64 for transport or testing."
    },
    {
      title: "PNG to SVG Converter",
      href: "png-to-svg.html",
      category: "Developer Tools",
      tags: ["PNG", "SVG", "Trace"],
      description: "Convert simple PNG logos to SVG using browser-based vector tracing."
    },
    {
      title: "JSON Formatter",
      href: "json-pretty-print.html",
      category: "Developer Tools",
      tags: ["JSON", "Format", "Pretty Print"],
      description: "Format and pretty print JSON for readability."
    },
    {
      title: "JSON Minifier",
      href: "json-minify.html",
      category: "Developer Tools",
      tags: ["JSON", "Minify", "Compact"],
      description: "Convert JSON into compact single-line format."
    },
    {
      title: "JSON Validator",
      href: "json-validator.html",
      category: "Developer Tools",
      tags: ["JSON", "Validate", "Errors"],
      description: "Validate JSON and find syntax errors with line and column details."
    },
    {
      title: "JSON Diff Tool",
      href: "json-diff.html",
      category: "Developer Tools",
      tags: ["JSON", "Diff", "Compare"],
      description: "Compare two JSON documents and find added, removed, and changed values."
    },
    {
      title: "Base64 to JSON Formatter",
      href: "base64-to-json.html",
      category: "Data Tools",
      tags: ["JSON", "Base64", "Format"],
      description: "Decode Base64 and format it as readable JSON when the decoded content is valid JSON."
    },
    {
      title: "CSV Splitter",
      href: "csv-splitter.html",
      category: "Data Tools",
      tags: ["CSV", "Split", "Rows", "Size"],
      description: "Split a large CSV into smaller browser-generated files by maximum KB size or rows per file."
    },
    {
      title: "CSV Duplicate Remover",
      href: "csv-duplicate-remover.html",
      category: "Data Tools",
      tags: ["CSV", "Duplicates", "Clean"],
      description: "Remove duplicate CSV rows after trimming spaces, normalizing text, or checking a specific column."
    },
    {
      title: "CSV Price Updater",
      href: "csv-price-updater.html",
      category: "Data Tools",
      tags: ["CSV", "Prices", "SKU"],
      description: "Update product prices in bulk using SKU matching."
    },
    {
      title: "PDF to CSV Converter",
      href: "pdf-to-csv.html",
      category: "Data Tools",
      tags: ["PDF", "CSV", "Extract"],
      description: "Extract tables or text from PDF files and export as CSV."
    },
    {
      title: "CSV to JSON Converter",
      href: "csv-to-json.html",
      category: "Data Tools",
      tags: ["CSV", "JSON", "Nested"],
      description: "Convert CSV into flat or nested JSON using dot notation."
    },
    {
      title: "JSON to CSV Converter",
      href: "json-to-csv.html",
      category: "Data Tools",
      tags: ["JSON", "CSV", "Flatten"],
      description: "Convert flat or nested JSON into CSV using dot notation."
    },
    {
      title: "Online Notepad",
      href: "online-notepad.html",
      category: "Text Tools",
      tags: ["Notes", "Editor", "Files"],
      description: "Write, edit, open, search, highlight, copy, and download notes locally in the browser."
    },
    {
      title: "Online Code Editor",
      href: "online-code-editor.html",
      category: "Developer Tools",
      tags: ["Code", "Editor", "Syntax"],
      description: "A lightweight CodeMirror editor with line numbers, dark mode, and common syntax modes."
    },
    {
      title: "Text Compare",
      href: "text-compare.html",
      category: "Text Tools",
      tags: ["Compare", "Diff"],
      description: "Compare two text blocks line by line and spot additions, removals, and changed lines."
    },
    {
      title: "Word Counter",
      href: "word-counter.html",
      category: "Text Tools",
      tags: ["Words", "Characters", "Reading"],
      description: "Count words, characters, lines, sentences, and estimated reading time as you type."
    },
    {
      title: "Find and Replace",
      href: "find-and-replace.html",
      category: "Text Tools",
      tags: ["Find", "Replace", "Highlight"],
      description: "Find text, highlight matches with color, replace first match, or replace all matches."
    }
  ];

  window.ToolsDirectory = { tools };

  window.setToolStatus = function (elementOrId, message, type) {
    const element = typeof elementOrId === "string" ? document.getElementById(elementOrId) : elementOrId;
    if (!element) return;
    element.textContent = message || "";
    element.classList.remove("success", "error", "warning");
    if (type) element.classList.add(type);
  };

  window.downloadTextFile = function (text, filename, mimeType) {
    const blob = new Blob([text], { type: mimeType || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename || "download.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  window.copyTextToClipboard = async function (text) {
    if (!text) throw new Error("Nothing to copy.");
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  };

  function renderToolCards() {
    const grid = document.querySelector("[data-tool-grid]");
    if (!grid) return;

    const searchInput = document.querySelector("[data-tool-search]");
    const categoryButtons = Array.from(document.querySelectorAll("[data-category-filter]"));
    let activeCategory = "All";

    function render() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const filtered = tools.filter((tool) => {
        const matchesCategory = activeCategory === "All" || tool.category === activeCategory;
        const haystack = `${tool.title} ${tool.category} ${tool.tags.join(" ")} ${tool.description}`.toLowerCase();
        return matchesCategory && (!query || haystack.includes(query));
      });

      grid.innerHTML = filtered.map((tool) => `
        <a class="tool-card" href="${tool.href}" data-tool-card>
          <span class="badge">${tool.category}</span>
          <h3>${tool.title}</h3>
          <p>${tool.description}</p>
          <span class="tag-row">${tool.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</span>
        </a>
      `).join("");

      const empty = document.querySelector("[data-tool-empty]");
      if (empty) empty.classList.toggle("hidden", filtered.length !== 0);
    }

    categoryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeCategory = button.dataset.categoryFilter;
        categoryButtons.forEach((item) => item.classList.toggle("active", item === button));
        render();
      });
    });

    if (searchInput) searchInput.addEventListener("input", render);
    render();
  }

  document.addEventListener("DOMContentLoaded", renderToolCards);
})();

/* Keep the book link independent of tool initialization. */
(function () {
  function addBookLink() {
    const header = document.querySelector(".site-header .nav-wrap");
    if (!header || header.querySelector(".book-ad")) return;

    const link = document.createElement("a");
    link.className = "book-ad";
    link.href = "https://www.amazon.com/dp/B0FPRH8CKX?th=1";
    link.target = "_blank";
    link.rel = "noopener noreferrer sponsored";
    link.setAttribute("aria-label", "Ad: 74 Floral Mandalas coloring book on Amazon (opens in a new tab)");
    const cover = new Image(30, 38);
    cover.alt = "";
    cover.src = "data:image/webp;base64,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";
    const label = document.createElement("span");
    label.textContent = "74 Floral Mandalas";
    const action = document.createElement("small");
    action.textContent = "Ad · Amazon ↗";
    label.append(action);
    link.append(cover, label);
    header.append(link);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addBookLink);
  } else {
    addBookLink();
  }
})();
