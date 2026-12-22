/**
  * HistoryTable.jsx
  * Created by Minahm Kim 6/12/17
  */

import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';

import * as ReviewHelper from '../../helpers/reviewHelper';

const propTypes = {
    submissionID: PropTypes.string
};

const HistoryHeader = ({submissionID = ''}) => {
    const [metadata, setMetadata] = useState(null);

    useEffect(() => {
        getMetadata();
    }, []);

    const getMetadata = () => {
        ReviewHelper.fetchSubmissionMetadata(submissionID)
            .then((response) => {
                setMetadata(response.data);
            })
            .catch((err) => {
                console.error(err);
            });
    };

    if (!metadata) {
        return null;
    }
    const lastValidated = moment.utc(metadata.last_validated).local().format('MM/DD/YYYY h:mm a');
    const createdOn = moment.utc(metadata.created_on).local().format('MM/DD/YYYY');
    return (
        <div className="container">
            <div className="row header">
                <div className="col-xs-6">
                    <p className="metadata">Agency: {metadata.agency_name}</p>
                    <p className="metadata">Reporting Period: {metadata.reporting_period}</p>
                </div>
                <div className="col-xs-6">
                    <p className="metadata">Created: {createdOn}</p>
                    <p className="metadata">Last Validated: {lastValidated}</p>
                </div>
                <div className="col-xs-12">
                    <hr />
                </div>
            </div>
        </div>
    );
};

HistoryHeader.propTypes = propTypes;
export default HistoryHeader;
