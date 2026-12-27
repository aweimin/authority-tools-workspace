const pipeline = (...fns) => (args) => fns.reduce((acc, cur) => cur(acc), args);

const uuid = ((_) => {
  let seq = 0;
  return () => {
    seq++;
    return `${new Date().getTime() + "-" + seq}`;
  };
})();
const getXmlTagReg = (tag, flag = "ig") => new RegExp(`<${tag}>[^<>]+</${tag}>`, flag);
const getXmlAttrReg = (attr, flag = "ig") => new RegExp(`${attr} ?= ?"([^"]+)"`, flag);
const count = (reg) => (str) => {
  let hit = 0;
  while (reg.exec(str)) hit++;
  return hit;
};

const rmTitle = (xml) => xml.replace(getXmlTagReg("title"), "");
const rmDesc = (xml) => xml.replace(getXmlTagReg("desc"), "");
const rmComments = (xml) => xml.replace(/<!--[^>]*-->/gi, "");
const rmBlankLines = (xml) =>
  xml
    .split("\n")
    .filter((str) => !!str.trim())
    .join("\n");
const rmNoRefIds = (xml) => {
  let reg = getXmlAttrReg("id");
  let result;
  while ((result = reg.exec(xml))) {
    let id = result[1];
    if (count(new RegExp(`["(]#?${id}[")]`, "gi"))(xml) === 1) {
      xml = xml.replace(new RegExp(`id ?= ?"${id}"`, "gi"), "");
    }
  }
  return xml;
};
const replaceIdToUuid = (xml) => {
  let reg = getXmlAttrReg("id");
  let result;
  while ((result = reg.exec(xml))) {
    let id = result[1];
    if (id.indexOf("uuid") === 0) continue;
    const reg = new RegExp(`["(]#?(${id})[")]`, "gi"),
      newId = `uuid-${uuid()}`;
    xml = xml.replace(reg, (match) => match.replace(id, newId));
  }
  return xml;
};

const replaceFill = (xml) => {
  let reg = getXmlAttrReg("fill");
  let result;
  while ((result = reg.exec(xml))) {
    let id = result[1];
    if (count(new RegExp(`["(]#?${id}[")]`, "gi"))(xml) === 1) {
      xml = xml.replace(new RegExp(`fill ?= ?"${id}"`, "gi"), 'fill="currentColor"');
    }
  }
  return xml;
};
const formatSvg = pipeline(
  rmTitle,
  rmDesc,
  rmComments,
  rmNoRefIds,
  replaceIdToUuid,
  replaceFill,
  rmBlankLines
);

const fs = require("fs");
const getAllSvgs = (path) => {
  let result = [];
  fs.readdirSync(path).forEach((item) => {
    if (fs.statSync(`${path}/${item}`).isDirectory()) {
      result = result.concat(getAllSvgs(`${path}/${item}`));
    } else {
      if (item.toLocaleLowerCase().indexOf(".svg") === item.length - 4)
        result.push(`${path}/${item}`);
    }
  });
  return result;
};

console.log(`====svg tidy begin====`);
const images = ["src/images/bg.svg", "src/images/hscs.svg", "src/images/button/question.svg"];
getAllSvgs(`src/images`).forEach((path) => {
  if (images.findIndex((v) => v === path) !== -1) {
    return;
  }
  let content = fs.readFileSync(path, "utf8");
  let formatedContent = formatSvg(content);
  if (formatedContent !== content) {
    fs.writeFileSync(path, formatSvg(content), "utf8");
    console.log(`svg tidy ${path}`);
  }
  if (formatedContent.indexOf("currentColor") < 0) {
    console.error(`${path} does not use currentColor`);
  }
});
console.log(`====svg tidy end======`);
