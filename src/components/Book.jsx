
import React from "react";
import "./Book.css";

const Book = ({
	number,
	title,
	originalTitle,
	releaseDate,
	description,
	pages,
	cover,
	index
}) => {
	return (
		<div className="book-card">
			<img className="book-cover" src={cover} alt={title} />
			<div className="book-info">
				<h2 className="book-title">{title}</h2>
				<h3 className="book-original-title">{originalTitle}</h3>
				<p className="book-release-date"><strong>Release Date:</strong> {releaseDate}</p>
				<p className="book-pages"><strong>Pages:</strong> {pages}</p>
				<p className="book-description">{description}</p>
			</div>
		</div>
	);
};

export default Book;
