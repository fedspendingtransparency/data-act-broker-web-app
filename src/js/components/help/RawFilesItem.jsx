/**
 * RawFilesItem.jsx
 * Created by Alisa Burdeyny 9/03/21
 */

import PropTypes from 'prop-types';

const propTypes = {
    item: PropTypes.object,
    currentLevel: PropTypes.string,
    itemAction: PropTypes.func
};

const RawFilesItem = ({item = { id: null, label: '' }, currentLevel = '', itemAction = null}) => {
    const clickAction = () => {
        itemAction(currentLevel, item.id, item.label);
    };

    let filePrefix = '';
    if (currentLevel === 'download') {
        if (item.filetype === 'FABS') {
            filePrefix = `Submission ${item.submission_id}: `;
        }
        else {
            filePrefix = `File ${item.filetype}: `;
        }
    }
    return (
        <div className="raw-files-item">
            {filePrefix}
            <button onClick={clickAction} className="raw-files-button">
                {item.label}
            </button>
        </div>
    );
};

RawFilesItem.propTypes = propTypes;
export default RawFilesItem;
