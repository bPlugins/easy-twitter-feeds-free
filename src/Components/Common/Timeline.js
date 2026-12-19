const themes = ['dark', 'light'];

const Timeline = ({ attributes, }) => {
    const { userName, config } = attributes;
    const { theme, width, height, scrolling, isHeader, isFooter, language } = config;

    const safeTheme = themes.includes(theme) ? theme : 'dark';

    return <iframe scrolling={scrolling} frameBorder="0" allowFullScreen className="twitter_iframe" style={{ position: 'static', visibility: 'visible', width: `${width}`, height: `${height}`, flexGrow: 1, overflow: "auto" }} title="Twitter Timeline" src={`https://syndication.twitter.com/srv/timeline-profile/screen-name/${encodeURIComponent(userName || '')}?dnt=false&frame=false&hideBorder=true&showHeader=${isHeader}&hideFooter=${!isFooter}&lang=${encodeURIComponent(language || '')}&showReplies=false&theme=${safeTheme}&transparent=false`}></iframe>;
}
export default Timeline;