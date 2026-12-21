import { useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { InspectorControls, BlockControls, AlignmentToolbar } from '@wordpress/block-editor';
import { PanelBody, TabPanel, TextControl, SelectControl, __experimentalUnitControl as UnitControl, __experimentalBoxControl as BoxControl } from '@wordpress/components';
import { produce } from 'immer';

// Settings Components
import { Label, ColorsControl, Typography, ShadowControl } from '../../bpl-tools/Components';
import { BorderControl } from '../../bpl-tools/Components/Deprecated';

import { tabController } from '../../bpl-tools/utils/functions';
import { sanitizeCSSValue } from '../../bpl-tools/utils/common';
import { emUnit, perUnit, pxUnit, vhUnit } from '../../bpl-tools/utils/options';

import { generalStyleTabs, yesNoOptions, themes, types } from './utils/options';
import { withSelect } from '@wordpress/data';
import { ProMiniCard } from './Components/ProPromo';

const Settings = ({ attributes, setAttributes, updateObj, currentPostId, currentPostType }) => {
	const { userName, type, config, alignment, border, shadow, button } = attributes;
	const { theme, width, height, scrolling } = config;
	const { tweetText, icon, typo, colors, padding } = button;

	// Swatches use CSS background, so a saved url() or image-set() would load; show cleaned values only.
	const cleanColor = v => (undefined === v ? v : sanitizeCSSValue(v));
	const shownColors = { ...colors, color: cleanColor(colors?.color), bg: cleanColor(colors?.bg), gradient: cleanColor(colors?.gradient) };

	const clickToCopyToolTipRef = useRef(null);
	const clickToCopyRef = useRef(null);

	const clickToCopy = async () => {
		if (!clickToCopyRef.current) { return; }
		const val = `[etf id=${currentPostId}]`;
		try {
			await navigator.clipboard.writeText(val);
		} catch {
			clickToCopyRef.current.select?.();
			document.execCommand('copy'); // Fallback for non-secure (HTTP) contexts
		}
		clickToCopyToolTipRef.current.textContent = __('Copied Successfully!', 'easy-twitter-feeds');
		setTimeout(() => {
			clickToCopyToolTipRef.current.textContent = __('Copy To Clipboard', 'easy-twitter-feeds');
		}, 1500);
	}

	return <>
		{type && <InspectorControls>
			{currentPostType == "easy-twitter-feeds" && <div className='etfFrontShortcode' >
				<TextControl value={`[etf id=${currentPostId}]`} className='etfShortcodeField' label={__('Copy Shortcode', 'easy-twitter-feeds')} onClick={clickToCopy} ref={clickToCopyRef} />
				<span className='easyTfTooltip' ref={clickToCopyToolTipRef}>{__('Copy To Clipboard', 'easy-twitter-feeds')}</span>
			</div>}

			<TabPanel className='bPlTabPanel easyTfTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}>{tab => <>
				{'general' === tab.name && <>
					<PanelBody className='bPlPanelBody' title={__('Twitter Feed', 'easy-twitter-feeds')}>
						{['timeline', 'follow', 'tweet'].includes(type) && <>
							<Label className='mb5'>{__('Username:', 'easy-twitter-feeds')}</Label>
							<TextControl value={userName} onChange={val => setAttributes({ userName: val })} />
						</>}

						<SelectControl
							className='mt20'
							label={__('Type', 'easy-twitter-feeds')}
							labelPosition='left'
							value={type}
							onChange={val => setAttributes({ type: val })}
							options={types}
						/>

						<ProMiniCard />
					</PanelBody>

					{['timeline'].includes(type) && <PanelBody className='bPlPanelBody' title={__('Config', 'easy-twitter-feeds')} initialOpen={false}>
						<UnitControl label={__('Width:', 'easy-twitter-feeds')} labelPosition='left' value={width} onChange={val => updateObj('config', 'width', val)} units={[pxUnit(610), emUnit(35), perUnit(100)]} />

						<UnitControl className='mt20' label={__('Height:', 'easy-twitter-feeds')} labelPosition='left' value={height} onChange={val => updateObj('config', 'height', val)} units={[pxUnit(500), emUnit(30), vhUnit(80)]} />

						<SelectControl className='mt20' label={__('Scrolling?', 'easy-twitter-feeds')} labelPosition='left' value={scrolling} onChange={val => updateObj('config', 'scrolling', val)} options={yesNoOptions} />

						<SelectControl className='mt20' label={__('Theme', 'easy-twitter-feeds')} labelPosition='left' value={theme} onChange={val => updateObj('config', 'theme', val)} options={themes} />
					</PanelBody>}

					{['tweet'].includes(type) && <PanelBody className='bPlPanelBody addRemoveItems editItem' title={__('Tweet Button', 'easy-twitter-feeds')}>
						<Label className='mb5'>{__('Tweet Text:', 'easy-twitter-feeds')}</Label>
						<TextControl value={tweetText} onChange={val => updateObj('button', 'tweetText', val)} />
					</PanelBody>}
				</>}


				{'style' === tab.name && <>
					<PanelBody className='bPlPanelBody' title={__('Twitter', 'easy-twitter-feeds')}>
						<BorderControl label={__('Border:', 'easy-twitter-feeds')} value={border} onChange={val => setAttributes({ border: val })} defaults={{ radius: '5px' }} />

						<ShadowControl label={__('Shadow:', 'easy-twitter-feeds')} value={shadow} onChange={val => setAttributes({ shadow: val })} produce={produce} />
					</PanelBody>


					{type !== 'timeline' && <PanelBody className='bPlPanelBody' title={__('Button', 'easy-twitter-feeds')}>

						<UnitControl className='mt20' label={__('Icon Width:', 'easy-twitter-feeds')} labelPosition='left' value={icon.width} onChange={val => updateObj('button', 'icon', val, 'width')} units={[pxUnit(28)]} />

						<UnitControl className='mt20' label={__('Icon Height:', 'easy-twitter-feeds')} labelPosition='left' value={icon.height} onChange={val => updateObj('button', 'icon', val, 'height')} units={[pxUnit(20)]} />

						<Typography className='mt20' label={__('Typography:', 'easy-twitter-feeds')} value={typo} onChange={val => updateObj('button', 'typo', val)} defaults={{ fontSize: { desktop: 14 } }} googleFontsNote={__('This plugin does not load fonts from Google. The chosen font shows only if your theme or the visitor\'s device has it.', 'easy-twitter-feeds')} />

						<ColorsControl className='mt20' label={__('Colors:', 'easy-twitter-feeds')} value={shownColors} onChange={val => updateObj('button', 'colors', val)} defaults={{ color: "#fff", bg: "#1d9bf0" }} />

						<br />

						<BoxControl label={__('Padding:', 'easy-twitter-feeds')} value={padding} onChange={val => updateObj('button', 'padding', val)} resetValues={{ top: "6px", right: "10px", bottom: "6px", left: "10px" }} />
					</PanelBody>}
				</>}
			</>}</TabPanel>
		</InspectorControls>}

		<BlockControls>
			<AlignmentToolbar value={alignment} onChange={val => setAttributes({ alignment: val })} describedBy={__('Twitter Alignment', 'easy-twitter-feeds')} alignmentControls={[
				{ title: __('Twitter in left', 'easy-twitter-feeds'), align: 'left', icon: 'align-left' },
				{ title: __('Twitter in center', 'easy-twitter-feeds'), align: 'center', icon: 'align-center' },
				{ title: __('Twitter in right', 'easy-twitter-feeds'), align: 'right', icon: 'align-right' }
			]} />
		</BlockControls>
	</>;
};
export default withSelect((select) => {
	const { getCurrentPostId, getCurrentPostType } = select('core/editor');
	return {
		currentPostId: getCurrentPostId(),
		currentPostType: getCurrentPostType()
	}
})(Settings);