import { twitterIcon } from "../../utils/icons";
import { xHandle } from "../../utils/functions";

const TweetButton = ({ attributes }) => {
    const { button } = attributes
    const userName = xHandle(attributes.userName);

    const twitterUrl = `https://twitter.com/intent/tweet?screen_name=${encodeURIComponent(userName)}&text=${encodeURIComponent(button.tweetText)}`;

    return <a href={twitterUrl} target="_blank" rel="noopener noreferrer" className="etfButton">
        {twitterIcon()}
        <span>Tweet to @{userName}</span>
    </a>
}

export default TweetButton;