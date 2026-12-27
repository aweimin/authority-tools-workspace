const getPixel = (str) => {
	const result = /(\d+)/.exec(str);
	if (result.length > 1) return parseInt(result[1], 10);
	else return 0;
};

const getContentWidth = (el) => {
	const styles = getComputedStyle(el);
	return el.clientWidth - getPixel(styles.paddingLeft) - getPixel(styles.paddingRight);
};
const findInnerSize = (el) => {
	const elSize = {
		width: Math.max(el.innerWidth || 0, el.scrollWidth || 0),
		height: Math.max(el.innerHeight || 0, el.scrollHeight || 0),
	};
	let totalMaxSize = elSize;
	if (el.children.length > 0) {
		for (let child of el.children) {
			const childSize = findInnerSize(child);
			totalMaxSize = {
				width: Math.max(totalMaxSize.width, childSize.width),
				height: Math.max(totalMaxSize.height, childSize.height),
			};
		}
	}
	return totalMaxSize;
};
const isOverflow = (el) => {
	const innerSize = findInnerSize(el);
	if (el.clientWidth < innerSize.width || el.clientHeight < innerSize.height) {
		return true;
	} else {
		if (el.classList.contains("ant-btn")) {
			const childrenWidth = Array.from(el.children).reduce((acc, cur) => {
				return acc + cur.clientWidth;
			}, 0);
			return getContentWidth(el) < childrenWidth;
		} else if (el.tagName === "SPAN" && el.parentElement.tagName === "TD") {
			return el.getBoundingClientRect().width > el.parentElement.getBoundingClientRect().width;
		} else {
			return false;
		}
	}
};

window.addEventListener("load", () => {
	const tip = document.querySelector("body>#global-tip");

	const positionTip = (x, y) => {
		let left = x + 10;
		let top = y + 10;

		if (left + tip.clientWidth > window.innerWidth) {
			left = window.innerWidth - tip.clientWidth;
		}
		if (top + tip.clientHeight > window.innerHeight) {
			top = y - 10 - tip.clientHeight;
			if (top < 0) top = 0;
		}

		if (!window.realDevicePixelRatio) {
			window.realDevicePixelRatio = 1;
		}
		tip.style.left = left * window.realDevicePixelRatio + "px";
		tip.style.top = top * window.realDevicePixelRatio + "px";
	};

	const showTip = (text, x, y) => {
		tip.innerText = text;
		positionTip(x, y);
		tip.style.visibility = "open";
	};

	const hideTip = () => {
		tip.style.visibility = "hidden";
	};

	document.addEventListener("mouseover", (e) => {
		if (
			e.target.matches(".ant-table td") ||
			e.target.matches(".ant-table td>span") ||
			e.target.matches(".ant-table th") ||
			e.target.matches(".ant-table th>div") ||
			e.target.matches(".ant-select-dropdown-menu-item") ||
			e.target.matches("*[hstip]")
		) {
			//table,某些列表不出tooltip
			if (!e.target.classList.contains("hsnotip")) {
				if (e.target.classList.contains("hs-svg-tip")) {
					showTip(e.target.getAttribute("hs-svg-tipInner"), e.clientX, e.clientY);
				} else if (e.target.matches("[qtip]")) {
					const tip = e.target.getAttribute("qtip");
					showTip(tip, e.clientX, e.clientY);
				} else {
					if (isOverflow(e.target)) {
						showTip(e.target.innerText, e.clientX, e.clientY);
					} else {
						hideTip();
					}
				}
			} else {
				hideTip();
			}
		} else {
			hideTip();
		}
	});

	document.addEventListener("mousemove", (e) => {
		if (tip.style.visibility === "open") {
			positionTip(e.clientX, e.clientY);
		}
	});
});
