import { getBorderCSS, getColorsCSS, getTypoCSS } from '../../bpl-tools/utils/getCSS';
import { sanitizeCSSValue } from '../../bpl-tools/utils/common';

// Saved attributes are never changed: a value that is not plain CSS is only left out when rendering
const alignments = ['left', 'center', 'right', 'justify'];
const sides = ['top', 'right', 'bottom', 'left'];

const css = v => sanitizeCSSValue(v);

const getAlign = alignment => alignments.includes(alignment) ? alignment : '';

const getBox = value => {
	if ('string' === typeof value) return css(value);
	if (!value || 'object' !== typeof value || Array.isArray(value)) return '';
	if (sides.every(side => !value[side])) return '';

	return sides.map(side => css(value[side]) || '0').join(' ');
};

const getShadows = list => Array.isArray(list) ? list.map(item => {
	const { hOffset = '0px', vOffset = '0px', blur = '0px', spreed = '0px', color = '#e7f0fe', isInset = false } = item || {};

	return [css(hOffset) || '0px', css(vOffset) || '0px', css(blur) || '0px', css(spreed) || '0px', css(color) || '#e7f0fe', isInset ? 'inset' : ''].join(' ').trim();
}).join(', ') : '';

const prop = (name, value) => value ? `${name}: ${value};` : '';

const Style = ({ attributes, id }) => {
	const { alignment, button = {}, border, shadow } = attributes;
	const { icon, typo, colors, padding } = button;

	const mainSl = `#${id}`;
	const blockSl = `${mainSl} .etfTwitterFeed`;

	const align = getAlign(alignment);

	return <style dangerouslySetInnerHTML={{
		__html: `
		${getTypoCSS('', typo)?.googleFontLink}
		${getTypoCSS(`${blockSl} .etfButton`, typo)?.styles}

		${mainSl}{
			${prop('text-align', align)}
		}
		${blockSl}{
			${prop('text-align', align)}
		}
		${blockSl} .etfButton{
		    ${getColorsCSS(colors)}
			${prop('padding', getBox(padding))}
		}
		${blockSl} .etfButton svg{
			width: ${css(icon?.width) || '20px'};
			height: ${css(icon?.height) || '20px'};
		}
		${blockSl} iframe, ${blockSl} .etfButton{
			${getBorderCSS(border)}
			${prop('box-shadow', getShadows(shadow))}
		}
	`}} />;
}
export default Style;
