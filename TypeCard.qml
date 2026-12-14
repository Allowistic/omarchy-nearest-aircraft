import QtQuick
import QtQuick.Shapes
import qs.Commons
import qs.Commons as Commons
import qs.Ui
import "AircraftTypes.js" as Types

// Hover card for the bar widget: a locally drawn silhouette of the aircraft
// type, its ICAO code and a short name. Everything is bundled; no images are fetched.
Item {
    id: root
    property var info: null
    readonly property real art: Style.space(88)
    readonly property real pad: Style.space(10)
    readonly property var drawing: info ? Types.silhouette(info.klass, info.engines, art / 100) : ({fill: "", stroke: ""})
    Translations { id: strings; directory: Qt.resolvedUrl("i18n") }
    readonly property string classBase: info && info.labelKey ? strings.t(info.labelKey) : ""
    readonly property string typeTitle: info ? (Types.title(info) || classBase) : ""
    readonly property string classText: classBase + (info && info.estimated ? strings.t("type.estimated").arg(info.category) : "")
    implicitWidth: Math.max(art, column.implicitWidth) + pad * 2
    implicitHeight: column.implicitHeight + pad * 2

    BorderSurface {
        anchors.fill: parent
        color: Commons.Color.tooltip.background
        borderSpec: Border.surfaceSpec("tooltip", "border", Commons.Color.tooltip.border, 1)
        radius: Style.cornerRadius
    }
    Column {
        id: column
        anchors.centerIn: parent
        spacing: Style.space(6)
        Shape {
            objectName: "typeSilhouette"
            anchors.horizontalCenter: parent.horizontalCenter
            width: root.art
            height: root.art
            preferredRendererType: Shape.CurveRenderer
            ShapePath {
                fillRule: ShapePath.WindingFill
                fillColor: Commons.Color.tooltip.text
                strokeColor: "transparent"
                strokeWidth: 0
                PathSvg { path: root.drawing.fill }
            }
            ShapePath {
                fillColor: "transparent"
                strokeColor: Commons.Color.accent
                strokeWidth: Math.max(1, Style.space(1.5))
                PathSvg { path: root.drawing.stroke }
            }
        }
        PlainText {
            objectName: "typeTitle"
            anchors.horizontalCenter: parent.horizontalCenter
            text: root.typeTitle
            color: Commons.Color.tooltip.text
            font.pixelSize: Style.font.bodySmall
            font.weight: Font.DemiBold
            wrapMode: Text.NoWrap
            horizontalAlignment: Text.AlignHCenter
        }
        PlainText {
            objectName: "typeClass"
            anchors.horizontalCenter: parent.horizontalCenter
            text: root.classText
            color: Commons.Color.tooltip.text
            opacity: 0.7
            font.pixelSize: Style.font.bodySmall
            wrapMode: Text.NoWrap
            horizontalAlignment: Text.AlignHCenter
        }
    }
}
