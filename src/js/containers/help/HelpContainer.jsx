/**
* HelpPageContainer.jsx
* Created by Nipun Monga 11/21/16
*/

import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import * as HelpHelper from 'helpers/helpHelper';
import HelpPage from 'components/help/helpPage';
import ResourcesPage from 'components/help/resourcesPage';
import HistoryPage from 'components/help/historyPage';
import RawFilesPage from 'components/help/RawFilesPage';
import DataSourcesPage from 'components/help/DataSourcesPage';

const propTypes = {
    type: PropTypes.oneOf(['dabs', 'fabs']),
    path: PropTypes.string,
    session: PropTypes.object
};

const HelpPageContainer = ({path = '/help', session = {}, ...props}) => {
    const [changelog, setChangelog] = useState('');
    const [technical, setTechnical] = useState('');
    const [latestRelease, setLatestRelease] = useState('');
    const [technicalHistory, setTechnicalHistory] = useState('');
    const [releaseHistory, setReleaseHistory] = useState('');

    useEffect(() => {
        loadChangelog();
        loadTechnical();
    }, []);

    const loadChangelog = () => {
        const output = {
            body: '',
            latestRelease: '',
            history: '',
            historySections: []
        };

        HelpHelper.loadChangelog()
            .then((res) => {
                const data = HelpHelper.parseMarkdown(res.data);
                output.body = data.body;
                output.latestRelease = data.sections[0].name;
                return HelpHelper.loadHistory();
            })
            .then((res) => {
                const data = HelpHelper.parseMarkdown(res.data);
                output.history = data.body;
                output.historySections = data.sections;

                setChangelog(output.body);
                setLatestRelease(output.latestRelease);
                setReleaseHistory(output.history);
            })
            .catch((err) => {
                console.error(err);
            });
    };

    const loadTechnical = () => {
        const output = {
            body: '',
            history: '',
            historySections: []
        };

        HelpHelper.loadTechnicalNotes()
            .then((res) => {
                const data = HelpHelper.parseMarkdown(res.data);
                output.body = data.body;
                return HelpHelper.loadTechnicalHistory();
            })
            .then((res) => {
                const data = HelpHelper.parseMarkdown(res.data);
                output.history = data.body;
                output.historySections = data.sections;
    
                setTechnical(output.body);
                setTechnicalHistory(output.history);
            })
            .catch((err) => {
                console.error(err);
            });
    };

    const currentRoute = path.toLowerCase();
    const helpOnly = session.user.helpOnly;
    if (currentRoute === '/resources' || currentRoute === '/fabsresources') {
        return (<ResourcesPage
            session={session}
            {...props}
            helpOnly={helpOnly} />);
    }
    else if (currentRoute === '/rawfiles' || currentRoute === '/fabsrawfiles') {
        return (<RawFilesPage
            session={session}
            {...props}
            helpOnly={helpOnly} />);
    }
    else if (currentRoute === '/datasources' || currentRoute === '/fabsdatasources') {
        return (<DataSourcesPage
            session={session}
            {...props}
            helpOnly={helpOnly} />);
    }
    else if (currentRoute === '/history' || currentRoute === '/fabshistory') {
        return (<HistoryPage
            session={session}
            {...props}
            latestRelease={latestRelease}
            technicalHistory={technicalHistory}
            releaseHistory={releaseHistory}
            history="release"
            helpOnly={helpOnly} />);
    }
    else if (currentRoute === '/technicalhistory' || currentRoute === '/fabstechnicalhistory') {
        return (<HistoryPage
            session={session}
            {...props}
            latestRelease={latestRelease}
            technicalHistory={technicalHistory}
            releaseHistory={releaseHistory}
            history="technical"
            helpOnly={helpOnly} />);
    }
    return (<HelpPage
        session={session}
        {...props}
        changelog={changelog}
        technical={technical}
        latestRelease={latestRelease}
        helpOnly={helpOnly} />);
};

HelpPageContainer.propTypes = propTypes;

export default connect(
    (state) => ({ session: state.session })
)(HelpPageContainer);
