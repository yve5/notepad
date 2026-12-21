const formatDate = (timestamp) =>
  new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
  }).format(new Date(timestamp));

export default formatDate;
