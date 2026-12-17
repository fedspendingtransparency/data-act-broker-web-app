/**
  * HistoryTable.jsx
  * Created by Minahm Kim 06/05/17
  */

import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import * as SubmissionListHelper from 'helpers/submissionListHelper';
import * as UtilHelper from 'helpers/util';

const propTypes = {
    submissionID: PropTypes.string.isRequired
};

const HistoryTable = (props) => {
    const [active, setActive] = useState(-1);
    const [activeType, setActiveType] = useState('publication');
    const [publications, setPublications] = useState(null);
    const [certifications, setCertifications] = useState(null);
    const [warning, setWarning] = useState({
        active: false,
        type: 'warning',
        header: '',
        body: ''
    });

    useEffect(() => {
        getSubmissionHistory();
    }, []);

    const getSubmissionHistory = () => {
        SubmissionListHelper.loadSubmissionHistory(parseInt(props.submissionID, 10))
            .then((res) => {
                setActive(0);
                setPublications(res.data.publications);
                setCertifications(res.data.certifications);
            })
            .catch((err) => {
                console.error(err);
            });
    };

    const getSignedUrlFile = (index) => {
        let urlFile = null;
        if (activeType === 'certification') {
            urlFile = certifications[active].certified_files[index];
        }
        else {
            urlFile = publications[active].published_files[index];
        }
        setWarning({
            active: true,
            type: 'warning',
            header: 'Opening File. Please Wait',
            body: 'Retreiving file from server. Please wait.'
        });
        SubmissionListHelper.getSubmissionFile(props.submissionID, urlFile.published_files_history_id,
            urlFile.is_warning)
            .then((res) => {
                window.open(res.data.url);
                setWarning({
                        active: false
                });
            })
            .catch((err) => {
                console.error(err);
                setWarning({
                        active: true,
                        type: 'danger',
                        header: 'History Error',
                        body: err.response.data.message
                });
            });
    };

    const getSignedUrlZip = () => {
        let historyId = null;
        if (activeType === 'certification') {
            historyId = certifications[active].certify_history_id;
        }
        else {
            historyId = publications[active].publish_history_id;
        }
        setWarning({
                active: true,
                type: 'warning',
                header: 'Zipping File. Please Wait',
                body: 'Zipping files and retreiving zip from server. Please wait.'
        });
        SubmissionListHelper.getSubmissionZip(props.submissionID, historyId, activeType)
            .then((res) => {
                window.open(res.data.url);
                setWarning({
                        active: false
                });
            })
            .catch((err) => {
                console.error(err);
                setWarning({
                        active: true,
                        type: 'danger',
                        header: 'History Error',
                        body: err.response.data.message
                });
            });
    };

    const setActiveSubmission = (index, type) => {
        setActive(index);
        setActiveType(type);
    };

    const handlePublishedSelect = (e) => {
        e.preventDefault();
        const activeIndex = parseInt(e.target.value, 10);
        setActiveSubmission(activeIndex, 'publication');
    };

    const handleCertifiedSelect = (e) => {
        e.preventDefault();
        const activeIndex = parseInt(e.target.value, 10);
        setActiveSubmission(activeIndex, 'certification');
    };

    const activeList = () => {
        let activeSubmissionsFiles = null;
        if (activeType === 'certification') {
            activeSubmissionsFiles = certifications[active].certified_files;
        }
        else {
            activeSubmissionsFiles = publications[active].published_files;
        }
        const list = [];
        for (let i = 0; i < activeSubmissionsFiles.length; i++) {
            const onKeyDownHandler = UtilHelper.createOnKeyDownHandler(getSignedUrlFile, [i]);
            list.push(
                <div
                    role="button"
                    tabIndex={0}
                    className="file-link"
                    onKeyDown={onKeyDownHandler}
                    onClick={() => getSignedUrlFile(i)}
                    key={i}>
                    {activeSubmissionsFiles[i].filename}
                </div>);
        }
        return list;
    };

    const publicationList = () => {
        const list = [];
        const publicationsList = publications;
        for (let i = 0; i < publicationsList.length; i++) {
            if (active === i && activeType === 'publication') {
                list.push(
                    <li key={i}>
                        <span className="active-submission">
                            Published by {publicationsList[i].publishing_user.name} on&nbsp;
                            {UtilHelper.convertToLocalDate(publicationsList[i].publish_date, true)}
                        </span>
                    </li>);
            }
            else {
                const onKeyDownHandler = UtilHelper.createOnKeyDownHandler(setActiveSubmission,
                    [i, 'publication']);
                list.push(
                    <li key={i}>
                        <button
                            className="submission"
                            tabIndex={0}
                            onKeyDown={onKeyDownHandler}
                            onClick={handlePublishedSelect}
                            value={i}>
                            Published by {publicationsList[i].publishing_user.name} on&nbsp;
                            {UtilHelper.convertToLocalDate(publicationsList[i].publish_date, true)}
                        </button>
                    </li>);
            }
        }
        return list;
    };

    const certificationList = () => {
        const list = [];
        const certificationsList = certifications;
        for (let i = 0; i < certificationsList.length; i++) {
            if (active === i && activeType === 'certification') {
                list.push(
                    <li key={i}>
                        <span className="active-submission">
                            Certified by {certificationsList[i].certifying_user.name} on&nbsp;
                            {UtilHelper.convertToLocalDate(certificationsList[i].certify_date, true)}
                        </span>
                    </li>);
            }
            else {
                const onKeyDownHandler = UtilHelper.createOnKeyDownHandler(setActiveSubmission,
                    [i, 'certification']);
                list.push(
                    <li key={i}>
                        <button
                            className="submission"
                            tabIndex={0}
                            onKeyDown={onKeyDownHandler}
                            onClick={handleCertifiedSelect}
                            value={i}>
                            Certified by {certificationsList[i].certifying_user.name} on&nbsp;
                            {UtilHelper.convertToLocalDate(certificationsList[i].certify_date, true)}
                        </button>
                    </li>);
            }
        }
        return list;
    };

    let dispPublications = null;
    let dispCertifications = null;
    let fileList = null;
    let warningMessage = null;
    let current = null;
    if (active !== -1) {
        if (activeType === 'certification') {
            current = UtilHelper.convertToLocalDate(certifications[active].certify_date);
        }
        else {
            current = UtilHelper.convertToLocalDate(publications[active].publish_date);
        }
        dispPublications = publicationList();
        dispCertifications = certificationList();
        fileList = activeList();
    }
    if (warning.active) {
        warningMessage = (
            <div className={`alert alert-${warning.type}`}>
                <div className="usa-da-icon error-icon">
                    <FontAwesomeIcon icon="circle-exclamation" className="exclamation-circle-icon" />
                </div>
                <div className="alert-text">
                    <div className="alert-header-text">{warning.header}</div>
                    <p>{warning.body}</p>
                </div>
            </div>
        );
    }

    let downloadButton = null;
    if (fileList != null && fileList.length > 0) {
        downloadButton = (
            <button
                className="usa-da-download"
                onClick={() => getSignedUrlZip(active)}>
                <FontAwesomeIcon icon="cloud-arrow-down" /> Download All Files (.zip)
            </button>
        );
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    {warningMessage}
                </div>
            </div>
            <div className="row">
                <div className="col-md-6">
                    <h2>Publish History</h2>
                    <p className="cert-desc">
                        Select a publication date to download the submission and warning files.
                    </p>
                    <ul className="submission-list publications">
                        {dispPublications}
                    </ul>
                    <h2>Certify History</h2>
                    <p className="cert-desc">
                        Select a certification date to download the submission and warning files.
                    </p>
                    <ul className="submission-list">
                        {dispCertifications}
                    </ul>
                </div>
                <div className="col-md-6 download-box">
                    <h2>Download Files: {current}</h2>
                    {fileList}
                    {downloadButton}
                </div>
            </div>
        </div>
    );
};

HistoryTable.propTypes = propTypes;
export default HistoryTable;
