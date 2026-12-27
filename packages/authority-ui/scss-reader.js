const fs = require("fs");

module.exports = path => {
  const reg = /^([$@][^;]+);(?:[ ]*\/\/([^\r\n]*))?/gm;
  const content = fs.readFileSync(path, "utf-8");
  let lines = [],
    result;
  while ((result = reg.exec(content))) {
    lines.push({
      content: (result[1] || "").trim(),
      comment: (result[2] || "").trim()
    });
  }
  const { imports, vars } = lines
    .filter(line => Boolean(line.content))
    .reduce(
      (acc, cur) => {
        if (cur.content.indexOf("@import") === 0) {
          acc.imports.push(/"([.@_-\w/]+)"/.exec(cur.content)[1]);
        }
        if (cur.content.indexOf("$") === 0) {
          const [key, value] = cur.content
            .split(":")
            .map(str => str.trim().replace(/\\/g, "\\\\"))
            .map(str => (str.endsWith(";") ? str.slice(0, str.length - 1) : str));
          acc.vars.push({ key, value, comment: cur.comment });
        }
        return acc;
      },
      { imports: [], vars: [] }
    );

  const getFinalValue = (item, vars) => {
    const targetVar = vars.find(v => v !== item && v.key === item.value);
    if (targetVar) {
      if (targetVar.value.indexOf("$") === 0) {
        return getFinalValue(targetVar, vars);
      } else {
        return targetVar.value;
      }
    } else {
      return item.value;
    }
  };

  return {
    imports,
    vars: vars.map(item => {
      if (item.value.indexOf("$") === 0) {
        return {
          ...item,
          value: getFinalValue(item, vars)
        };
      } else {
        return item;
      }
    })
  };
};
