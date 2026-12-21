/**
 * RawFilesContent.jsx
 * Created by Alisa Burdeyny 9/03/21
 */

import PropTypes from 'prop-types';

import RawFilesBreadcrumb from 'components/help/RawFilesBreadcrumb';
import RawFilesItem from 'components/help/RawFilesItem';

const propTypes = {
    fileType: PropTypes.object,
    agency: PropTypes.object,
    year: PropTypes.object,
    period: PropTypes.object,
    currentList: PropTypes.array,
    stateReset: PropTypes.func,
    itemAction: PropTypes.func
};

const RawFilesContent = ({
    fileType = { id: null, label: '' },
    agency = { id: null, label: '' },
    year = { id: null, label: '' },
    period = { id: null, label: '' },
    currentList = [],
    stateReset = null,
    itemAction = null
}) => {
    let currentLevel = 'fileType';
    const breadcrumbList = [
        <RawFilesBreadcrumb
            key="home"
            clickable={fileType.id !== null}
            stateReset={stateReset} />
    ];
    const resetState = {
        fileType: { id: null, label: '' },
        agency: { id: null, label: '' },
        year: { id: null, label: '' },
        period: { id: null, label: '' }
    };

    if (fileType.id !== null) {
        currentLevel = 'agency';
        resetState.fileType = fileType;

        breadcrumbList.push('/');
        breadcrumbList.push(
            <RawFilesBreadcrumb
                key="file-type"
                clickable={agency.id !== null}
                resetState={Object.assign({}, resetState)}
                label={fileType.label}
                stateReset={stateReset} />
        );
    }

    if (agency.id !== null) {
        currentLevel = 'year';
        resetState.agency = agency;

        breadcrumbList.push('/');
        breadcrumbList.push(
            <RawFilesBreadcrumb
                key="agency"
                clickable={year.id !== null}
                resetState={Object.assign({}, resetState)}
                label={agency.label}
                stateReset={stateReset} />
        );
    }

    if (year.id !== null) {
        currentLevel = 'period';
        resetState.year = year;

        breadcrumbList.push('/');
        breadcrumbList.push(
            <RawFilesBreadcrumb
                key="year"
                clickable={period.id !== null}
                resetState={Object.assign({}, resetState)}
                label={year.label}
                stateReset={stateReset} />
        );
    }

    if (period.id !== null) {
        currentLevel = 'download';
        breadcrumbList.push('/');
        breadcrumbList.push(<RawFilesBreadcrumb key="period" label={period.label} />);
    }

    const items = currentList.map((item) =>
        (<RawFilesItem
            key={item.id}
            item={item}
            currentLevel={currentLevel}
            itemAction={itemAction} />)
    );

    return (
        <div className="usa-da-help-content">
            <div className="raw-files-page">
                <h2>Raw Agency Submission Files</h2>
                <div className="raw-files-breadcrumbs">
                    {breadcrumbList}
                </div>
                {items}
            </div>
        </div>
    );
};

RawFilesContent.propTypes = propTypes;
export default RawFilesContent;
