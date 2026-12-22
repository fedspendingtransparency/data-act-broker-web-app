/**
 * RawFilesBreadcrumb.jsx
 * Created by Alisa Burdeyny 9/03/21
 */

import React from 'react';
import PropTypes from 'prop-types';

const propTypes = {
    clickable: PropTypes.bool,
    resetState: PropTypes.object,
    label: PropTypes.string,
    stateReset: PropTypes.func
};

const RawFilesBreadcrumb = ({
    clickable = false,
    resetState = {
        fileType: { id: null, label: '' },
        agency: { id: null, label: '' },
        year: { id: null, label: '' },
        period: { id: null, label: '' }
    },
    label = 'Home',
    stateReset = null
}) => {
    const resetClick = () => {
        stateReset(resetState);
    };

    let breadcrumbClass = 'raw-files-breadcrumb';
    if (label === 'Home') {
        breadcrumbClass = `${breadcrumbClass} first`;
    }
    let breadcrumb = <span className={breadcrumbClass}>{label}</span>;
    if (clickable) {
        breadcrumb = (
            <button className={breadcrumbClass} onClick={resetClick}>
                {label}
            </button>
        );
    }
    return (
        <React.Fragment>
            {breadcrumb}
        </React.Fragment>
    );
};

RawFilesBreadcrumb.propTypes = propTypes;
export default RawFilesBreadcrumb;
