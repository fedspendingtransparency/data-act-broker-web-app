/**
 * RawFilesPage.jsx
 * Created by Alisa Burdeyny 9/03/21
 */

import { useState } from 'react';
import PropTypes from 'prop-types';
import * as HelpHelper from 'helpers/helpHelper';

import Navbar from 'components/SharedComponents/navigation/NavigationComponent';
import Banner from 'components/SharedComponents/Banner';
import Footer from 'components/SharedComponents/FooterComponent';
import RawFilesContent from 'components/help/RawFilesContent';
import HelpNav from './helpNav';

const propTypes = {
    session: PropTypes.object,
    type: PropTypes.oneOf(['dabs', 'fabs']),
    helpOnly: PropTypes.bool
};

const RawFilesPage = ({session = {}, type = '', helpOnly = false}) => {
    const [fileType, setFileType] = useState({ id: null, label: '' });
    const [agency, setAgency] = useState({ id: null, label: '' });
    const [year, setYear] = useState({ id: null, label: '' });
    const [period, setPeriod] = useState({ id: null, label: '' });
    const [currentList, setCurrentList] = useState([
        { id: 'dabs', label: 'Raw Data Accountability Broker Submission (DABS) Files' },
        { id: 'fabs', label: 'Raw Financial Assistance Broker Submission (FABS) Files' }
    ]);

    const getDrilldownLevel = (tmpState) => {
        HelpHelper.rawFilesDrilldown(tmpState.fileType.id, tmpState.agency.id, tmpState.year.id, tmpState.period.id)
            .then((res) => {
                setFileType(tmpState.fileType);
                setAgency(tmpState.agency);
                setYear(tmpState.year);
                setPeriod(tmpState.period);
                setCurrentList(res.data);
            })
            .catch((error) => {
                console.error(error);
            });
    };

    const itemAction = (level, id, label) => {
        if (level === 'download') {
            HelpHelper.downloadPublishedFile(id)
                .then((res) => {
                    window.open(res.data.url);
                })
                .catch((error) => {
                    console.error(error);
                });
        }
        else {
            const tmpState = {
                fileType: fileType,
                agency: agency,
                year: year,
                period: period
            };
            tmpState[level] = {id, label};
            getDrilldownLevel(tmpState);
        }
    };

    const stateReset = (newState) => {
        if (newState.fileType.id === null) {
            setFileType(newState.fileType);
            setAgency(newState.agency);
            setYear(newState.year);
            setPeriod(newState.period);
            setCurrentList([
                { id: 'dabs', label: 'Raw Data Broker (DABS) Files' },
                { id: 'fabs', label: 'Raw Financial Assistance (FABS) Files' }
            ]);
        }
        else {
            getDrilldownLevel(newState);
        }
    };

    const activeTab = type === 'fabs' ? 'FABSHelp' : 'help';
    const color = type === 'fabs' ? 'teal' : 'dark';
    return (
        <div className="usa-da-help-style-page" name="top">
            <div className="usa-da-page-content">
                <Navbar activeTab={activeTab} type={type} logoOnly={helpOnly} />
                <div className={`usa-da-content-${color} mb-60`}>
                    <div className="container">
                        <div className="row usa-da-page-title">
                            <div className="col-md-12 mt-40 mb-20">
                                <div className="display-2" data-contentstart="start" tabIndex={-1}>
                                    {type.toUpperCase()} | Raw Files
                                    <HelpNav
                                        selected="Raw Files"
                                        type={type}
                                        session={session} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <Banner type={type} />
                </div>
                <div className="container">
                    <div className="row usa-da-help-page">
                        <div className="col-md-12">
                            <RawFilesContent
                                fileType={fileType}
                                agency={agency}
                                period={period}
                                year={year}
                                currentList={currentList}
                                stateReset={stateReset}
                                itemAction={itemAction} />
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

RawFilesPage.propTypes = propTypes;
export default RawFilesPage;
