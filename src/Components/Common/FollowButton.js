import { twitterIcon } from "../../utils/icons";
import { xHandle } from "../../utils/functions";

const FollowButton = ({ attributes }) => {
    const userName = xHandle(attributes.userName);

    const twitterUrl = `https://twitter.com/intent/follow?region=follow_link&screen_name=${encodeURIComponent(userName)}`;

    return <a href={twitterUrl} target="_blank" rel="noopener noreferrer" className="etfButton">
        {twitterIcon()}
        <span> Follow @{userName}</span>
    </a>
}
export default FollowButton;