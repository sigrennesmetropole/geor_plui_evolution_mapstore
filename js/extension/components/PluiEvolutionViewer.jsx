import React from "react";
import {PropTypes} from 'prop-types';
import {
    Form,
    Glyphicon,
} from 'react-bootstrap';
import {PluiEvolutionRequestViewer} from "@js/extension/components/PluiEvolutionRequestViewer";
import {reproject} from "@mapstore/utils/CoordinatesUtils";
import {DEFAULT_PROJECTION, SYSTEM_PROJECTION} from "@js/extension/constants/plui-evolution-constants";

/**
 * Composant englobant le viewer PluiEvolutionRequestViewer
 * Contient un header et des boutons de navigation pour controler le viewer
 */
export class PluiEvolutionViewer extends React.Component {
    static propTypes = {
        openPanel: PropTypes.func,
        closeViewer: PropTypes.func,
        showMarker: PropTypes.func,
        hideMarker: PropTypes.func,
        viewerMode: PropTypes.bool,
        response: PropTypes.object,
        procedurePluiToExclude: PropTypes.object,
        attributeMappings: PropTypes.object
    };

    static defaultProps = {
        openPanel: () => {},
        closeViewer: () => {},
        showMarker: () => {},
        hideMarker: () => {},
        viewerMode: false,
        response: {features: []},
        procedurePluiToExclude: { concertation: [], approbation: [] },
        attributeMappings: {}
    }

    constructor(props) {
        super(props);
        this.state= {
            index: 0
        }
    }

    componentWillMount() {
        this.setState({initialized: false});
    }

    componentDidMount() {
        this.updateMarker();
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.index !== this.state.index
            || prevProps.response !== this.props.response
            || prevProps.viewerMode !== this.props.viewerMode) {
            this.updateMarker();
        }
    }

    componentWillUnmount() {
        this.props.hideMarker();
    }

    /**
     * Place le pin sur la demande plui affichée, ou le retire si aucune demande n'est affichée
     */
    updateMarker() {
        const feature = this.props.response?.features?.[this.state.index];
        if (this.props.viewerMode && feature?.geometry?.coordinates) {
            this.props.showMarker(this.getLatLng(feature));
        } else {
            this.props.hideMarker();
        }
    }

    /**
     * @param feature la demande plui
     * @returns {{lat: number, lng: number}} les coordonnées de la demande en EPSG:4326
     */
    getLatLng(feature) {
        const coordinates = feature ? feature.geometry.coordinates : [0, 0];
        const normalizedCoordinates = reproject(coordinates, SYSTEM_PROJECTION, DEFAULT_PROJECTION);
        return {lat: Number(normalizedCoordinates.y), lng: Number(normalizedCoordinates.x)};
    }

    render() {
        if (this.props.viewerMode) {
            return (
            <div className="plui-evolution-viewer">
                <Form>
                    {this.renderCoordinates()}
                    {this.renderPluiRequestsNavigation()}
                    <PluiEvolutionRequestViewer closeViewer={this.props.closeViewer}
                                                openPanel={this.props.openPanel}
                                                response={this.props.response}
                                                index={this.state.index}
                                                onNavigate={(newIndex) => this.setState({index: newIndex})}
                                                viewerMode={this.props.viewerMode}
                                                procedurePluiToExclude={this.props.procedurePluiToExclude}
                                                attributeMappings={this.props.attributeMappings}
                    />
                </Form>
            </div>
            )
        }
        return null;
    }

    /**
     * Affichage des boutons de navigations (précédent et suivant)
     * permettant de naviguer entre les demandes plui
     * @return {Element}
     */
    renderPluiRequestsNavigation() {
        return(
            <div className="button-navigation">
                <button
                    type="button"
                    className="square-button-md btn btn-primary"
                    disabled={this.state.index === 0}
                    onClick={this.handleClickButtonDisplayTaskBefore}>
                    <Glyphicon glyph="glyphicon glyphicon-chevron-left" />
                </button>
                <h4>
                    {this.state.index + 1} / {this.props.response?.features?.length}
                </h4>
                <button
                    type="button"
                    className="square-button-md btn btn-primary"
                    disabled={this.state.index === this.props.response?.features?.length - 1}
                    onClick={this.handleClickButtonDisplayTaskAfter}>
                    <Glyphicon glyph="glyphicon glyphicon-chevron-right" />
                </button>
            </div>
        )
    }

    /**
     * Permet la rendition de la barre d'affiche de la coordonnée cliquée
     * @returns {JSX.Element}
     */
    renderCoordinates() {
        const {lat: latitude, lng: longitude} = this.getLatLng(this.props.response.features[0]);
        return (
            <div className="coordinates-text">
                <span>
                    <Glyphicon glyph="map-marker"/>
                </span>
                <span> Lat: {latitude.toLocaleString(undefined, {maximumFractionDigits:3})}</span>
                <span>  -  Long: {longitude.toLocaleString(undefined, {maximumFractionDigits:3})}</span>
            </div>
        )
    }

    /**
     * Action pour afficher la demande plui suivante
     */
    handleClickButtonDisplayTaskAfter = (event) => {
        event.preventDefault();
        this.setState((prevState) => ({
            index: prevState.index + 1
        }));
    }

    /**
     * Action pour afficher la demande plui précédente
     */
    handleClickButtonDisplayTaskBefore = (event) => {
        event.preventDefault();
        this.setState((prevState) => ({
            index: prevState.index - 1
        }));
    }

}
