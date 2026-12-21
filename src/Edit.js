import { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { produce } from 'immer';
import { useBlockProps } from '@wordpress/block-editor';
// Settings Components
import { tabController } from '../../bpl-tools/utils/functions';

import Settings from './Settings';
import Style from './Style';
import { Button, Placeholder } from '@wordpress/components';
import Timeline from './Components/Common/Timeline';
import FollowButton from './Components/Common/FollowButton';
import TweetButton from './Components/Common/TweetButton';
import { twitterIcon } from './utils/icons';
import { types, proFeeds } from './utils/options';
import { pricingUrl } from './utils/functions';


// Defined once, outside Edit: bpl-tools' BtnGroup rebuilds its buttons on every render, so the first click
// on an unselected block (which selects it and re-renders) was lost and had to be repeated.
const TypeButtons = ({ onChange }) => <div role='group' className='components-button-group bPlBtnGroup'>
	{types.map(({ label, value }) => <Button key={value} size='compact' onClick={() => onChange(value)}>{label}</Button>)}
</div>;

const Edit = props => {
	const { attributes, setAttributes, clientId, isSelected } = props;
	const { type } = attributes;
	const proFeed = proFeeds.find(feed => feed.value === type); // Saved with Pro: free shows nothing for it on the site

	useEffect(() => tabController(), [isSelected]);

	const updateObj = (object, property, val, childProp = false) => {
		const newObj = produce(attributes[object], draft => {
			if (false !== childProp) {
				draft[property][childProp] = val;
			} else {
				draft[property] = val;
			}
		});
		setAttributes({ [object]: newObj });
	}



	const id = `etfTwitterFeed-${clientId}`

	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} updateObj={updateObj} />

		<div {...useBlockProps()} id={id}>
			<Style attributes={attributes} id={id} />

			<div className={`etfTwitterFeed`}>
				{proFeed ? <Placeholder icon={twitterIcon('#03A9F4')} label={proFeed.label} instructions={__('This feed type comes with Easy Twitter Feeds Pro. The free plugin shows nothing for it on your site. Choose a free feed type instead:', 'easy-twitter-feeds')}>
					<TypeButtons onChange={val => setAttributes({ type: val })} />
					<a className='easyTfProLink' href={pricingUrl()} target='_blank' rel='noopener noreferrer'>{__('Get Pro', 'easy-twitter-feeds')}</a>
				</Placeholder> : type ? <>
					{type == "timeline" && <div className="easyTfTimelineFrame">
						<Timeline attributes={attributes} />
					</div>}
					{type == "follow" && <FollowButton attributes={attributes} />}
					{type == "tweet" && <TweetButton attributes={attributes} />}
				</> :
					<Placeholder icon={twitterIcon('#03A9F4')} instructions={__("Choose a Feed type to get started.", "easy-twitter-feeds")} label={__("Choose a Feed Type", "easy-twitter-feeds")}>
						<TypeButtons onChange={val => setAttributes({ type: val })} />
					</Placeholder>}
			</div>
		</div>
	</>;
};
export default Edit;


