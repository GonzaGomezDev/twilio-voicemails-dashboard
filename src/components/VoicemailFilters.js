import { Label, Option, Select, Input, Button } from "@twilio-paste/core";
import React, { useState } from "react";

const VoicemailFilters = ({ filters, onFilterChange }) => {
	const [phoneFilter, setPhoneFilter] = useState(filters.phone || "");

	// Handle status change
	const handleStatusChange = (e) => {
		onFilterChange(
			{
				...filters,
				status: e.target.value,
			},
			true
		);
	};

	// Handle phone filter change
	const handlePhoneChange = (e) => {
		setPhoneFilter(e.target.value);
	};

	// Handle phone filter submit
	const handlePhoneSubmit = (e) => {
		e.preventDefault();
		onFilterChange(
			{
				...filters,
				phone: phoneFilter,
			},
			true
		);
	};

	const handleWorkflowChange = (e) => {
		onFilterChange(
			{
				...filters,
				workflow_name: e.target.value,
			},
			true
		);
	};

	// Clear phone filter
	const handleClearPhone = () => {
		setPhoneFilter("");
		onFilterChange(
			{
				...filters,
				phone: "",
			},
			true
		);
	};

	return (
		<div
			style={{
				padding: "10px 16px",
				borderBottom: "1px solid rgb(225, 227, 234)",
			}}
		>
			<div
				style={{
					display: "flex",
					flexWrap: "wrap",
					gap: "16px",
					alignItems: "flex-end",
				}}
			>
				<div>
					<>
						<Label htmlFor="status-filter">Status</Label>
						<Select
							id="status-filter"
							value={filters.status || "new"}
							onChange={handleStatusChange}
						>
							<Option value="">All</Option>
							<Option value="new">New</Option>
							<Option value="read">Read</Option>
							<Option value="all">All</Option>
						</Select>
					</>
				</div>
				<div>
					<>
						<Label htmlFor="workflow-filter">Workflow</Label>
						<Select
							id="workflow-filter"
							value={filters.workflow_name || "all"}
							onChange={handleWorkflowChange}
						>
							<Option value="all">All</Option>
							<Option value="Euthanasia">Euthanasia</Option>
							<Option value="Cremation">Cremation</Option>
							<Option value="General Support">
								General Support
							</Option>
						</Select>
					</>
				</div>
			</div>

			<div>
				<form onSubmit={handlePhoneSubmit} style={{ display: "flex" }}>
					<div
						style={{
							display: "flex",
							marginTop: "10px",
							gap: "10px",
							width: "100%",
						}}
					>
						<Input
							type="text"
							placeholder="Search by phone number"
							value={phoneFilter}
							onChange={handlePhoneChange}
							style={{
								padding: "6px 10px",
								width: "200px",
								marginRight: "10px",
							}}
						/>
						<div style={{ display: "flex", gap: "10px" }}>
							<Button type="submit" variant="primary">
								Search
							</Button>
							<Button
								variant="secondary"
								onClick={handleClearPhone}
							>
								Clear
							</Button>
						</div>
					</div>
				</form>
			</div>
		</div>
	);
};

export default VoicemailFilters;
