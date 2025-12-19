import * as flex from "@twilio/flex-ui";

const VoicemailDashboardButton = ({ activeView }) => {
	return (
		<flex.SideLink
			key="voicemail-nav"
			icon="Audio"
			label="Voicemail"
			showLabel={true}
            isActive={activeView === "voicemail-view"}
			onClick={() =>
				flex.Actions.invokeAction("NavigateToView", {
					viewName: "voicemail-view",
				})
			}
		>
			Voicemails Dashboard
		</flex.SideLink>
	);
};

export default VoicemailDashboardButton;