import { xHandle } from '../../utils/functions';

const themes = ['dark', 'light'];

const Timeline = ({ attributes, }) => {
    const { config } = attributes;
    const userName = xHandle(attributes.userName);
    const { theme, width, height, scrolling } = config;

    const safeTheme = themes.includes(theme) ? theme : 'dark';

    return <iframe scrolling={scrolling} frameBorder="0" allowFullScreen className="easyTfTimelineFrame" style={{ position: 'static', visibility: 'visible', width: `${width}`, height: `${height}`, flexGrow: 1, overflow: "auto" }} title="Twitter Timeline" src={`https://syndication.twitter.com/srv/timeline-profile/screen-name/${encodeURIComponent(userName)}?dnt=false&frame=false&hideBorder=true&showHeader=true&hideFooter=false&lang=en&showReplies=false&theme=${safeTheme}&transparent=false`}></iframe>;
}
export default Timeline;