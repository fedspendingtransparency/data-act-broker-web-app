/**
 * DataSourcesPage.jsx
 * Created by Alisa Burdeyny 9/22/21
 */

import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import * as HelpHelper from 'helpers/helpHelper';

import Navbar from 'components/SharedComponents/navigation/NavigationComponent';
import Banner from 'components/SharedComponents/Banner';
import Footer from 'components/SharedComponents/FooterComponent';
import DataSourcesContent from 'components/help/DataSourcesContent';
import HelpNav from './helpNav';

const propTypes = {
    session: PropTypes.object,
    type: PropTypes.oneOf(['dabs', 'fabs']),
    helpOnly: PropTypes.bool
};

const DataSourcesPage = ({session = {}, type = '', helpOnly = false}) => {
    const [updateDates, setUpdateDates] = useState({});

    useEffect(() => {
        getUpdateDates();
    }, []);

    const getUpdateDates = () => {
        HelpHelper.getDataSources()
            .then((res) => {
                setUpdateDates(res.data);
            })
            .catch((error) => {
                console.error(error);
            });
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
                                    {type.toUpperCase()} | Data Sources
                                    <HelpNav
                                        selected="Data Sources"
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
                            <DataSourcesContent updateDates={updateDates} />
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

DataSourcesPage.propTypes = propTypes;
export default DataSourcesPage;
