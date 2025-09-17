-- Insert sample water sources
INSERT INTO public.water_sources (name, location, latitude, longitude, source_type, quality_status, ph_level, turbidity, bacteria_count) VALUES
('Community Well A', 'Downtown District', -1.2921, 36.8219, 'well', 'safe', 7.2, 1.5, 0),
('Borehole B1', 'Eastlands Area', -1.2864, 36.8172, 'borehole', 'safe', 6.8, 2.1, 0),
('Spring Water Source', 'Highland Region', -1.3031, 36.8344, 'spring', 'unsafe', 8.1, 4.2, 150),
('River Access Point', 'Riverside Community', -1.2756, 36.8089, 'river', 'contaminated', 6.2, 8.5, 500),
('Public Tap Station', 'Central Market', -1.2845, 36.8258, 'tap', 'safe', 7.0, 1.0, 0);

-- Insert sample alerts
INSERT INTO public.alerts (title, message, alert_type, severity, location, latitude, longitude, is_active) VALUES
('Water Contamination Alert', 'High bacteria levels detected in River Access Point. Avoid consumption until further notice.', 'water_contamination', 'high', 'Riverside Community', -1.2756, 36.8089, true),
('Health Advisory', 'Increased cases of waterborne illness reported in Highland Region. Boil water before consumption.', 'health_outbreak', 'medium', 'Highland Region', -1.3031, 36.8344, true),
('Maintenance Notice', 'Scheduled maintenance on Public Tap Station. Alternative sources available nearby.', 'general', 'low', 'Central Market', -1.2845, 36.8258, false);
