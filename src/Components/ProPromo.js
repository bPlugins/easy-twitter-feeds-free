import { __ } from '@wordpress/i18n';

import { pricingUrl } from '../utils/functions';
import { proFeeds } from '../utils/options';

/**
 * Small reminder card in the Inspector sidebar: lists the feed types that come with Pro.
 */
export const ProMiniCard = () => (
	<a className='easyTfProMini' href={pricingUrl()} target='_blank' rel='noopener noreferrer'>
		<span className='easyTfProMini__body'>
			<strong>{__('3 more feed types in Pro', 'easy-twitter-feeds')}</strong>
			<span>{proFeeds.map(feed => feed.label.replace(' Feed', '')).join(' · ')}</span>
		</span>
		<span className='easyTfProMini__arrow' aria-hidden='true'>&rarr;</span>
	</a>
);
