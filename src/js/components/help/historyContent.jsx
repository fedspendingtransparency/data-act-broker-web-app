/**
 * HistoryContent.jsx
 * Created by Emily Gullo 9/27/16
 */

import PropTypes from 'prop-types';
import Markdown from 'react-markdown';

const propTypes = {
    history: PropTypes.string,
    title: PropTypes.string
};

const HistoryContent = ({history = '', title = ''}) => {
    return (
        <div className="usa-da-help-content">
            <h2>{title}</h2>
            <p><b>Note</b>: Links in the archive are not kept up to date and may no longer work.</p>
            <Markdown>{history}</Markdown>
        </div>
    );
};

HistoryContent.propTypes = propTypes;
export default HistoryContent;
