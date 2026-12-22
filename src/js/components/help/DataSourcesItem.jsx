/**
 * DataSourcesItem.jsx
 * Created by Alisa Burdeyny 10/07/21
 */

import PropTypes from 'prop-types';
import moment from 'moment';

const propTypes = {
    title: PropTypes.string,
    uses: PropTypes.string,
    description: PropTypes.string,
    source: PropTypes.object,
    updatedAt: PropTypes.string
};

const DataSourcesItem = ({title = '', uses = '', description = '', source = null, updatedAt = ''}) => {
    const updatedDate = updatedAt !== '' ? moment.utc(updatedAt, 'MM/DD/YYYY h:mm:ss') : '';
    const updatedString = updatedDate !== '' ?
        `Updated about ${updatedDate.fromNow()} (${updatedDate.local().format('MM/DD/YYYY h:mm:ss')})` :
        null;
    return (
        <div className="data-sources-item">
            <h3>{title}</h3>
            <h4>Used In</h4>
            <p>{uses}</p>
            <h4>Description</h4>
            <p>{description}</p>
            <h4>Data Source</h4>
            {source}
            <p className="updated-at">{updatedString}</p>
        </div>
    );
};

DataSourcesItem.propTypes = propTypes;
export default DataSourcesItem;
