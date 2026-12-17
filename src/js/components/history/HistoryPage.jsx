/**
  * HistoryPage.jsx
  * Created by Minahm Kim 06/08/17
  */

import PropTypes from 'prop-types';
import Navbar from '../SharedComponents/navigation/NavigationComponent';
import Footer from '../SharedComponents/FooterComponent';
import HistoryTable from './HistoryTable';
import HistoryHeader from './HistoryHeader';

const propTypes = {
    submissionID: PropTypes.string,
    type: PropTypes.string
};

const HistoryPage = ({submissionID = '', type = ''}) => {
    return (
        <div>
            <div className="usa-da-site_wrap usa-da-history-page">
                <Navbar activeTab="submissionTable" type={type} />
                <div className="usa-da-content-dark">
                    <div className="container">
                        <div className="row usa-da-page-title">
                            <div className="col-md-12 mt-40 mb-20">
                                <div className="display-2" data-contentstart="start">
                                    Submission History
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <HistoryHeader submissionID={submissionID} />
                <HistoryTable submissionID={submissionID} />
            </div>
            <Footer />
        </div>
    );
};

HistoryPage.propTypes = propTypes;
export default HistoryPage;
