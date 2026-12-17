// Keep the original excerpts readable even when scripts are disabled.
(() => {
  const tokens = /(?<comment>\/\/.*|\/\*.*?\*\/)|(?<keyword>\b(?:if|else|for|in|return|const|override|bool|int|float|Color3f|Point[23]f|Vector3f)\b)|(?<number>\b(?:true|false|\d+\.?\d*(?:e-?\d+)?f?)\b)|(?<function>\b\w+(?=\())/g;
  for (const code of document.querySelectorAll(".paige-listing pre code")) {
    const source = code.textContent;
    const fragment = document.createDocumentFragment();
    let start = 0;
    for (const match of source.matchAll(tokens)) {
      const token = document.createElement("span");
      token.className = Object.keys(match.groups).find(key => match.groups[key]);
      token.textContent = match[0];
      fragment.append(source.slice(start, match.index), token);
      start = match.index + match[0].length;
    }
    fragment.append(source.slice(start));
    code.replaceChildren(fragment);
  }
})();
