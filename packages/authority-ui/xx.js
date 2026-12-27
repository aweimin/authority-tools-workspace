var a = function (val, r) {
  let showVal = "";
  if (val) {
    if (Array.isArray(val)) {
      showVal = val.map((value) => value.rule_id).join(",");
    } else {
      showVal = val.rule_id;
    }
  }
  return showVal;
};
Array.isArray();
